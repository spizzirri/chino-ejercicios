import sys,os,json,subprocess,numpy as np
from faster_whisper import WhisperModel
M=None
def model(size='medium'):
    global M
    if M is None: M=WhisperModel(size,device='cpu',compute_type='int8',cpu_threads=8)
    return M
def pcm(path):
    b=subprocess.run(['ffmpeg','-v','error','-i',path,'-af','apad=pad_dur=0.5','-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    return np.frombuffer(b,dtype=np.int16).astype(np.float32)/32768
def tr2(path,prompt=None,beam=5,pad=1.0):
    x=pcm(path);x=np.concatenate([np.zeros(int(16000*pad),np.float32),x])
    segs,_=model().transcribe(x,language='zh',beam_size=beam,temperature=0,vad_filter=False,condition_on_previous_text=False,without_timestamps=True,initial_prompt=prompt)
    return ''.join(s.text for s in segs).strip()
def tr(path):
    segs,_=model().transcribe(pcm(path),language='zh',beam_size=5,vad_filter=False,condition_on_previous_text=False,initial_prompt='以下是普通话。')
    return ''.join(s.text for s in segs).strip()
if __name__=='__main__':
    for p in sys.argv[1:]: print(p, '=>', tr(p), flush=True)
