"""Chép bản dựng vào nhánh xem trước của repo: trang chủ, thư mục phim/, quy tắc lưu đệm, mã nguồn"""
import os, shutil, json, glob
S='/home/claude/mui'; R='/home/claude/lanhgift-mui'
shutil.copy(S+'/out/site/index.html',R+'/index.html'); shutil.rmtree(R+'/phim',ignore_errors=True); shutil.copytree(S+'/out/site/phim',R+'/phim')
v=json.load(open(R+'/vercel.json'))
if not any(h['source']=='/phim/(.*)' for h in v['headers']):
    i=[k for k,h in enumerate(v['headers']) if h['source']=='/anh/(.*)'][0]; v['headers'].insert(i+1,{'source':'/phim/(.*)','headers':[{'key':'Cache-Control','value':'public, max-age=31536000, immutable'}]}); open(R+'/vercel.json','w').write(json.dumps(v,indent=2,ensure_ascii=False)+'\n')
N=R+'/phim-nguon'; shutil.rmtree(N,ignore_errors=True); os.makedirs(N+'/engine'); os.makedirs(N+'/tools'); os.makedirs(N+'/art')
for f in glob.glob(S+'/engine/*.js'): shutil.copy(f,N+'/engine')
for f in glob.glob(S+'/tools/*.py'): shutil.copy(f,N+'/tools')
shutil.copy(S+'/build.py',N); shutil.copy(S+'/art/frames.json',N+'/art'); shutil.copy(S+'/base/index.html',N+'/trang-goc-2d.html')
open(N+'/README.md','w').write('''# Phim giấy Mùi Lành: mã nguồn

Trang chủ lanhgift.com chạy hành trình Mùi Lành bằng WebGL2 ("phim giấy"), dựng lại từ đúng bộ minh hoạ 2D của trang.

- `trang-goc-2d.html`: trang chủ 2D trước khi có phim giấy (cũng là bản dự phòng đang nằm sẵn trong trang).
- `build.py`: ghép phim giấy vào trang gốc, chỉ chèn thêm, không đổi chữ, giá, SEO. Kết quả là `index.html` và thư mục `phim/`.
- `engine/`: máy vẽ và kịch bản từng cảnh (nối theo thứ tự tên file).
- `tools/`: mặt trống đồng Ngọc Lũ 16 vành vẽ bằng vector (`trong.py`), dựng hình giấy thành ảnh (`canh0.py` đến `canh7.py`, `lachuoi.py`), đóng gói (`dung.py`), chụp và thử (`chup.py`, `duoi.py`, `thu1.py`, `thu2.py`, `sosanh.py`), so độ sáng, độ gắt với bản cũ (`doisanh.py`), đo tương phản chữ (`doctuong.py`).
- `art/frames.json`: vị trí từng mảnh trong ảnh đã đóng gói.

Tắt phim giấy khi cần: xoá đoạn script cuối trang có chữ "phim giấy", trang tự về bản 2D.
Thư mục này không được đưa lên máy chủ (xem `.vercelignore`).
''')
ig=R+'/.vercelignore'; t=open(ig).read() if os.path.exists(ig) else ''
if 'phim-nguon' not in t: open(ig,'a').write('phim-nguon\n')
print(sum(os.path.getsize(f) for f in glob.glob(R+'/phim/*'))//1024,'KB phim')
