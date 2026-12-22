# Renders the original seamless pink-silk background loop. Usage: make_bg.py out.mp4 poster.jpg
import numpy as np,cv2,subprocess,sys
W,H,F,N=432,768,24,192;y,x=np.mgrid[0:H,0:W].astype('float32');u=x/W;v=y/H*1.78;T=2*np.pi
rng=np.random.default_rng(7);b=[(rng.random(),rng.random(),rng.uniform(16,58),rng.choice([-1,1]),rng.random(),rng.uniform(.12,.34)) for _ in range(26)]
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(F),'-i','-','-an','-c:v','libx264','-crf','27','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
lo=np.array([176,142,250],'float32');mid=np.array([222,204,255],'float32');hi=np.array([246,244,255],'float32')   # BGR pinks
for i in range(N):
    t=T*i/N;d=u*1.3+v*.9
    w=np.sin(T*d+.9*np.sin(T*v*.7+t)+.5*np.sin(T*u*1.1-t));w2=np.sin(T*(d*2.1-u*.6)+1.2*np.sin(T*u*.5+t)+np.cos(t)*.6)
    s=np.clip(.5+.34*w+.16*w2,0,1)[...,None];im=np.where(s<.5,lo+(mid-lo)*s*2,mid+(hi-mid)*(s-.5)*2).astype('float32')
    layer=np.zeros((H,W),'float32')
    for bx,by,r,dr,ph,al in b:
        cx=int((bx+.05*np.sin(t+ph*T))*W);yy=(by-dr*i/N)%1*(H+160)-80;f=al*(.6+.4*np.sin(t*2+ph*T));o=np.zeros((H,W),'float32');cv2.circle(o,(cx,int(yy)),int(r),float(f),-1,cv2.LINE_AA);layer+=o
    layer=cv2.GaussianBlur(layer,(0,0),5)[...,None];im=im+(255-im)*np.clip(layer,0,.8);im=np.clip(im+rng.normal(0,.7,im.shape),0,255).astype('uint8')
    if i==0: cv2.imwrite(sys.argv[2],im,[1,78])
    p.stdin.write(im.tobytes())
p.stdin.close();p.wait()
