# Removes the white background from the supplied picture, keeping an even white sticker edge. Usage: cutout.py in outdir webp
import cv2,numpy as np,sys
from PIL import Image
im=cv2.cvtColor(np.array(Image.open(sys.argv[1]).convert('RGB')),cv2.COLOR_RGB2BGR);S=2
big=cv2.resize(im,None,fx=S,fy=S,interpolation=cv2.INTER_LANCZOS4)
den=cv2.bilateralFilter(big,5,10,4);sharp=np.clip(den*1.3-cv2.GaussianBlur(den,(0,0),1.6)*.3,0,255).astype('uint8')
dark=(im.min(2)<205).astype('uint8');n,l,st,_=cv2.connectedComponentsWithStats(cv2.dilate(dark,np.ones((3,3),'uint8')),connectivity=8)
keep=np.isin(l,[i for i in range(1,n) if st[i,4]>150]).astype('uint8')*255
keep=cv2.resize(keep,None,fx=S,fy=S,interpolation=cv2.INTER_LINEAR);keep=((keep>127)*255).astype('uint8')
r=26;k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1));m=cv2.dilate(keep,k)
c,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);m=np.zeros_like(m);cv2.drawContours(m,[max(c,key=cv2.contourArea)],-1,255,-1)
a=cv2.GaussianBlur(m,(0,0),7);a=np.clip((a.astype(float)-128)*2.2+128,0,255).astype('uint8')
# replace the faint grey sticker line and jpeg noise near the edge with clean white
e=2*(r-7)+1;inner=cv2.erode(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(e,e)));w=cv2.GaussianBlur(inner,(0,0),2)[...,None]/255.
rgb=(sharp*w+255*(1-w)).astype('uint8');out=np.dstack([cv2.cvtColor(rgb,cv2.COLOR_BGR2RGB),a]);ys,xs=np.where(a>0)
o=Image.fromarray(out).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1));o.save(sys.argv[2]+'/picture-transparent-hires.png');o2=o.copy();o2.thumbnail((820,820),Image.LANCZOS);o2.save(sys.argv[3],quality=88,method=6);print(o.size,o2.size)
bg=Image.new('RGB',o2.size,(168,31,76));bg.paste(o2,(0,0),o2);bg.save(sys.argv[4])
