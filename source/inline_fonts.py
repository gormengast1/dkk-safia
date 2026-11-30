import base64
p='/home/claude/build/out/assets/site.css'; c=open(p).read()
for f in ['Unbounded','Onest']:
    d=base64.b64encode(open(f'/home/claude/build/out/fonts/{f}.woff','rb').read()).decode()
    c=c.replace(f'url(../fonts/{f}.woff)',f'url(data:font/woff;base64,{d})')
open(p,'w').write(c)
