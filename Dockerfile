FROM haedlessdev/portnote:1.2.0

COPY 翻译增加文件/index.html /app/.next/server/app/index.html
COPY 翻译增加文件/dash.html /app/.next/server/app/dash.html
COPY 翻译增加文件/firfe.js /app/.next/static/firfe.js
COPY 翻译增加文件/page-d66e1843edb668dc.js /app/.next/static/chunks/app/page-d66e1843edb668dc.js
COPY 翻译增加文件/page-2a8343fec5d9a5bc.js /app/.next/static/chunks/app/dash/page-2a8343fec5d9a5bc.js


LABEL 原项目地址="https://github.com/crocofied/PortNote"
LABEL 镜像制作者="https://space.bilibili.com/17547201"
LABEL GitHub主页="https://github.com/Firfr/port_note-zh"
LABEL Gitee主页="https://gitee.com/firfe/port_note-zh"

# docker buildx build --platform linux/amd64 --tag firfe/port_note-zh:1.2.0 --load .
# docker buildx build --platform linux/arm64 --tag firfe/port_note-zh:1.2.0-arm64 --load .
