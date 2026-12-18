# EASILER 易事尔

永康市易事尔工贸有限公司的产品页。内容来自企业画册：21V 牧田接口锂电池组、系列尺寸、两处基地和认证。

页面是静态文件，放在 `site/`。

本地预览：

```bash
cd site
python3 -m http.server 3847 --bind 127.0.0.1
```

然后打开 http://127.0.0.1:3847/ 。

线上地址：https://tensonenergy.com/

首页能看到全部产品。产品列表在 `/products/`，单个产品在 `/products/型号/`。这一页上的二维码打开的就是这一页，二维码下面是这一页的网址。资料只改 `app/src/data/catalog.json`，然后在 `app` 里运行 `npm run build`。构建时把数据写进 HTML，打开页面时不再请求 JSON。产品路径发布后不能改，规则在 `AGENTS.md`。

首页右上角可以切换中文和英文，名字前面有国旗。产品列表和产品页有全部 26 种语言，名字前面也有国旗。打开一种语言，这一页的标题、说明和报告名称都会换成这种语言。选择记在这台浏览器里。首页地址可以带 `?lang=en` 或 `?lang=zh`。产品页读同一个记录，地址上的 `?lang=` 优先。

搜索引擎优化的文件是 `site/robots.txt` 和 `site/sitemap.xml`。提交给百度要在 [百度搜索资源平台](https://ziyuan.baidu.com/) 验证 tensonenergy.com，再提交站点地图 `https://tensonenergy.com/sitemap.xml`。验证码要在那里生成，不能写死在页面里。
