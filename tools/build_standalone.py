"""Build a portable HTML with all three real videos, pictures and fonts embedded."""
from pathlib import Path
import base64, json, mimetypes, re
ROOT=Path(__file__).resolve().parents[1]
def data(path):
    return 'data:'+ (mimetypes.guess_type(path.name)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(path.read_bytes()).decode()
def build():
    html=(ROOT/'index.html').read_text()
    css=(ROOT/'css/style.css').read_text()
    css=re.sub(r'url\([\"\']?([^\)\"\']+)[\"\']?\)',lambda m:'url("'+data((ROOT/'css'/m[1]).resolve())+'")',css)
    html=re.sub(r'<link rel="preload"[^>]+>', '',html)
    html=html.replace('<link rel="stylesheet" href="css/style.css">','<style>'+css+'</style>')
    html=re.sub(r'src="(assets/images/[^"]+)"',lambda m:'src="'+data(ROOT/m[1])+'"',html)
    media={x.name:data(x) for x in (ROOT/'assets/videos').glob('*.mp4') if x.name in ['interview-original.mp4','interview-v1.mp4','interview-v2.mp4']}
    assert len(media)==3,'Missing videos'
    posters={x.name:data(x) for x in (ROOT/'assets/images').glob('interview-*.jpg')}
    script='window.courseEmbeddedMedia='+json.dumps(media)+';window.courseEmbeddedPosters='+json.dumps(posters)+';\n'+(ROOT/'js/presentation.js').read_text()
    html=html.replace('<script src="js/presentation.js" defer></script>','')
    html=html.replace('</body>','<script>'+script.replace('</script','<\\/script')+'</script></body>')
    target=ROOT/'release/AI剪輯入門課_內含影片.html'; target.parent.mkdir(exist_ok=True);target.write_text(html)
    print(str(target));print('Bytes:',target.stat().st_size)
if __name__=='__main__': build()
