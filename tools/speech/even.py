# Brings every clip to one tempo, one pitch and one loudness, and starts each on its first sound,
# so a letter, a word and a sentence are heard as one person in one room. Each finished clip is marked, so running this again
# touches only new ones.
import json,base64,os,sys,subprocess,tempfile,math,numpy as np,parselmouth
from multiprocessing import Pool
sys.path.insert(0,'tools/speech');import pace
D='site/voice';SR=24000;LOUD=-17.;HEAD,TAIL=.02,.08;MARK=b'geeti-even-1'
L=json.load(open('tools/speech/lines.json'))
def read(b):
    r=subprocess.run(['ffmpeg','-v','error','-f','mp3','-i','-','-f','f32le','-ac','1','-ar',str(SR),'-'],input=b,capture_output=True,check=True)
    return np.frombuffer(r.stdout,np.float32).astype(float)
def write(a):
    # a real file, not a pipe: only then does the header tell players to skip the encoder's own 46 ms of silence
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','56k','-map_metadata','-1','-metadata','comment='+MARK.decode(),'-id3v2_version','3','-write_id3v1','0',d+'/a.mp3'],input=a.astype(np.float32).tobytes(),check=True);return open(d+'/a.mp3','rb').read()
def level(a):
    k=SR//100;return np.sqrt((a[:len(a)//k*k].reshape(-1,k)**2).mean(1)+1e-12)
def edges(a,floor=.04,gap=.15):
    """first and last moment of the voice. Starts from the loud parts and adds softer sounds only when they sit close by,
    so breath and room noise further out, which some clips have for half a second, do not count as voice"""
    o=level(a);top=o.max();o2=o>top*floor;i=0;runs=[]
    while i<len(o):
        j=i
        while j<len(o) and o2[j]==o2[i]:j+=1
        if o2[i] and j-i>=3:runs.append((i,j,o[i:j].max()>top*.2))
        i=j
    core=[k for k,r in enumerate(runs) if r[2]]
    if not core:return 0,len(a)/SR
    x,y=core[0],core[-1]
    while x and (runs[x][0]-runs[x-1][1])*.01<gap and runs[core[0]][0]-runs[x-1][0]<25:x-=1
    while y<len(runs)-1 and (runs[y+1][0]-runs[y][1])*.01<gap:y+=1
    return runs[x][0]*.01,runs[y][1]*.01
def height(a):
    f=parselmouth.Sound(a,SR).to_pitch_ac(pitch_floor=90,pitch_ceiling=450).selected_array['frequency'];f=f[f>0]
    return float(np.median(f)) if len(f)>4 else 0.
def loud(a):
    e=level(a);e=e[e>e.max()*.1];return 20*math.log10(np.sqrt((e**2).mean()))
def look(a,t):
    s,e=edges(a);f=height(a);return s,e,(e-s)/pace.seconds(t),f/pace.PITCH if f else 1.
def near(x,ok,left):
    d=math.log(x);return 1 if abs(d)<=ok else math.exp(math.copysign(left,d)-d)
def even(job):
    k,b,t=job
    if MARK in b or MARK.decode().encode('utf-16-le') in b:return k,None
    a=read(b);s,e,slow,high=look(a,t)
    # Bangla words often begin and end very softly, so look a little past the clear part of the voice
    s0,e0=edges(a,.008);s,e=max(s0,s-.06,0),min(max(e0,e),e+.25);a=a[max(0,int((s-HEAD)*SR)):int((e+TAIL)*SR)]
    # differences too small to hear are left alone, since every change costs a little clearness
    # and larger ones are brought only to the edge of what still sounds the same
    beat=min(1.4,max(.72,near(slow,.12,.05)));tone=min(1.14,max(.87,near(high,.09,.05)))
    if beat!=1 or tone!=1:   # playing faster or slower moves the pitch with the least harm to the words; atempo then sets the length
        r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'asetrate={SR*tone:.0f},aresample={SR},atempo={1/(beat*tone)}','-f','f32le','-'],input=a.astype(np.float32).tobytes(),capture_output=True,check=True)
        a=np.frombuffer(r.stdout,np.float32).astype(float)
    a=a*10**((LOUD-loud(a))/20);top=np.abs(a).max()
    if top>.85:a=np.where(np.abs(a)>.6,np.sign(a)*(.6+.32*np.tanh((np.abs(a)-.6)/.32)),a)   # round the peaks, never clip
    n,m=int(.006*SR),int(.05*SR);a[:n]*=np.linspace(0,1,n);a[-m:]*=np.cos(np.linspace(0,math.pi/2,m))**2
    return k,write(a)
def run(v):
    P={};J=[]
    for c in range((len(L)+59)//60):
        p=f'{D}/{v}-{c}.js'
        if not os.path.exists(p):continue
        t=open(p,encoding='utf8').read();P[c]=json.loads(t[t.index('=')+1:t.rindex(';')])
        J+=[((c,j),base64.b64decode(x),L[c*60+j]) for j,x in enumerate(P[c]) if x]
    with Pool() as pool:R=[r for r in pool.imap_unordered(even,J,chunksize=8) if r[1]]
    for (c,j),b in R:P[c][j]=base64.b64encode(b).decode()
    for c in {k[0] for k,_ in R}:open(f'{D}/{v}-{c}.js','w',encoding='utf8').write(f"window.CLIPS['{v}-{c}']="+json.dumps(P[c],separators=(',',':'))+';\n')
    print(v,'evened',len(R),'of',len(J),flush=True)
if __name__=='__main__':
    for v in sys.argv[1:] or ['l']:run(v)
