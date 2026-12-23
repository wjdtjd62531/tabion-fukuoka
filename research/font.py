"""Rebuild TabionJP.woff2 from the variable Noto Sans JP (OFL, https://fonts.google.com/noto/specimen/Noto+Sans+JP).
Run after adding Japanese text: python research/font.py path/to/NotoSansJP.ttf   (pip install fonttools brotli)
Then set the printed sha256 in assets.json."""
import sys,re,subprocess,hashlib
from fontTools.ttLib import TTFont
from fontTools import subset

# The same files and ranges as tests/font.mjs.
files=[f for f in subprocess.check_output(['git','ls-files','*.js','*.html'],text=True).split() if '/' not in f and f!='leaflet.js']+['assets.json','manifest.webmanifest']
cjk=re.compile('[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]')
used={c for f in files for c in cjk.findall(open(f,encoding='utf-8').read())}
source=TTFont(sys.argv[1]);has=source.getBestCmap()
keep={ord(c) for c in used}|set(TTFont('TabionJP.woff2').getBestCmap())|set(range(32,127))
options=subset.Options(flavor='woff2',layout_features=['*'],name_IDs=['*'],name_languages=['*'])
s=subset.Subsetter(options);s.populate(unicodes=sorted(keep&set(has)));s.subset(source)
source.flavor='woff2';source.save('TabionJP.woff2')
# Characters Noto Sans JP does not have at all (simplified Chinese). Japanese text never belongs here.
open('research/font-zh.txt','w',encoding='utf-8',newline='\n').write(''.join(sorted(c for c in used if ord(c) not in has))+'\n')
print(len(used),'characters used; sha256',hashlib.sha256(open('TabionJP.woff2','rb').read()).hexdigest())
