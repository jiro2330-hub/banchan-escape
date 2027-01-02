# 렌더링한 PNG를 webp로 줄여 src/art.js 한 파일로 모아요. 쓰는 법: python pack.py <반찬 폴더> <가족> <나머지> <장소> <art.js>
import sys,os,io,base64,glob
from PIL import Image
fd,fm,th,pl,out=sys.argv[1:6];A={};T={}
def add(k,f,w,h,q,a=90,rgb=False,size=None):
    i=Image.open(f);i=i.convert('RGB' if rgb else 'RGBA')
    if size:i=i.resize(size,Image.LANCZOS)
    if not rgb:i=Image.composite(i,Image.new("RGBA",i.size),i.getchannel("A").point(lambda v:255 if v>2 else 0))
    b=io.BytesIO();i.save(b,'WEBP',quality=q,alpha_quality=a,method=6);A[k]=(w,h,base64.b64encode(b.getvalue()).decode());T[k[:2] if rgb else os.path.basename(os.path.dirname(f))]=T.get(k[:2] if rgb else os.path.basename(os.path.dirname(f)),0)+len(b.getvalue())
import re
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'foods.py')).read();HW=eval('dict('+re.search(r"^ALL=dict\((.+)\)$",src,re.M)[1]+')')
for k,(a,b) in HW.items():add(k,f'{fd}/{k}.png',2*(a+14),2*(b+18),90)
for f in sorted(glob.glob(fm+'/*.png')):k=os.path.basename(f)[:-4];add(k,f,*((132,126) if k[0]=='b' else (138,177)),88,90)
import json
for k,(a,b) in json.load(open(th+'/size.json')).items():add(k,f'{th}/{k}.png',2*a,2*b,90)
for f in sorted(glob.glob(pl+'/*.png')):add('p_'+os.path.basename(f)[:-4],f,430,980,84,rgb=True)
open(out,'w').write('// 3D로 미리 그려 둔 그림 모음. 직접 고치지 말고 tools/blender로 다시 만들어요. [너비, 높이, webp]\nexport const ART = {\n'+',\n'.join(f"'{k}':[{w:g},{h:g},'{b}']" for k,(w,h,b) in A.items())+'\n};\n')
print(len(A),round(os.path.getsize(out)/1e6,2),'MB',{k:round(v/1e6,2) for k,v in T.items()})
