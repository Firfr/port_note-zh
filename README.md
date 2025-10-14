# PortNote

一个局域网设备端口扫描记录管理项目。项目翻译基于原项目编译后的镜像制作。对http协议下的一键复制失效进行了优化。

- 原项目地址
  - GitHub仓库 https://github.com/crocofied/PortNote
- 我汉化和构建docker镜像的仓库
  - GitHub仓库 https://github.com/Firfr/port_note-zh
  - Gitee仓库 https://gitee.com/firfe/port_note-zh

## 汉化&修改&镜像制作

如果镜像拉取失败，请B站发私信，或提issues，  
华为云上的镜像仓库默认推送的镜像不是公开的，有可能是我忘记设置公开了。

当前制作镜像版本(或截止更新日期)：1.2.0

首先感谢原作者的开源。  
原项目没有中文，我就行了汉化，对http协议下复制失效做了优化，制作了中文docker镜像。

具体汉化了那些内容，请参考[翻译说明](./翻译说明.md)。

只做了汉化和简单修改，有问题，请到原作者仓库处反馈。

欢迎关注我B站账号 [秦曱凧](https://space.bilibili.com/17547201) (读作 qín yuē zhēng)  

有需要帮忙部署这个项目的朋友,一杯奶茶,即可程远程帮你部署，需要可联系。  
微信号 `E-0_0-`  
闲鱼搜索用户 `明月人间`  
或者邮箱 `firfe163@163.com`  
如果这个项目有帮到你。欢迎start。

如有其他问题，请提 issues，或发送B站私信。

## 镜像

从阿里云或华为云镜像仓库拉取镜像，注意填写镜像标签，镜像仓库中没有`latest`标签

容器内部端口`3000`。

- 国内仓库
  - AMD64镜像
    ```bash
    swr.cn-north-4.myhuaweicloud.com/firfe/port_note-zh:1.2.0
    ```
  - ARM64镜像
    ```bash
    swr.cn-north-4.myhuaweicloud.com/firfe/port_note-zh:1.2.0-arm64
    ```
- DockerHub仓库
  - AMD64镜像
    ```bash
    firfe/port_note-zh:1.2.0
    ```
  - ARM64镜像
    ```bash
    firfe/port_note-zh:1.2.0-arm64
    ```

## compose 文件部署 👍推荐

注意把下面文件内容中的**中文**替换成实际对应的内容。

```yaml
name: portnote

x-config: &config
  restart: always
  cpus: 1
  mem_limit: 512m
  logging:
    options:
      max-size: 1m
      max-file: "3"

services:
  portnote:
    container_name: portnote
    image: swr.cn-north-4.myhuaweicloud.com/firfe/port_note-zh:1.2.0
    <<: *config
    ports:
      - 访问端口:3000
    environment:
      JWT_SECRET: Firfe_JWT_SECRET
      USER_SECRET: Firfe_USER_SECRET
      LOGIN_USERNAME: 用户名
      LOGIN_PASSWORD: 密码
      DATABASE_URL: "postgresql://postgres:postgres@portnote-pg:5432/postgres"
    depends_on:
      portnote-pg:
        condition: service_started

  portnote-agent:
    container_name: portnote-agent
    image: haedlessdev/portnote-agent:1.2.0
    <<: *config
    environment:
      DATABASE_URL: "postgresql://postgres:postgres@portnote-pg:5432/postgres"
    depends_on:
      portnote-pg:
        condition: service_started

  portnote-pg:
    container_name: portnote-pg
    image: postgres:17.6-alpine3.22
    <<: *config
    environment:
      TZ: Asia/Shanghai
      TIME_ZONE: Asia/Shanghai
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: postgres
    volumes:
      # 数据位置
      - ./pg_data:/var/lib/postgresql/data

networks:
  default:
    name: portnote
    driver: bridge

```

## 效果截图

![首页](图片/首页.png)
