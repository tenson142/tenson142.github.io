# 公开仓库

这个仓库是公开的（`tenson142/tenson142.github.io`，https://tensonenergy.com/ ）。千万不要把访问令牌、密码、密钥、Cookie、`.env`、私钥提交进去。

# 产品路径

产品地址一旦发布就不能改。二维码会印出去，别人也会把链接分享出去，路径一变，旧链接就失效。

固定地址：

- `/` 首页。菜单就是「首页」和「产品列表」，首页上能看到全部产品。
- `/products/` 产品列表。列出全部产品。
- `/products/tc-0512/`、`tc-0513`、`tc-0515`、`tc-0520`、`tc-1012`、`tc-1013`、`tc-1015`、`tc-1020` 产品页。每页有一张二维码，码里就是这一页自己。

以前发过的 `/products/scan/`、`/products/tc-1013/scan/`、`/products-scan/tc-1013/` 这一类地址只跳回对应的产品页。新的二维码指向 `/products/型号/`。

以后加产品，路径用小写型号，例如 `/products/tc-1022/`。发布之后永久保留，不要改名，不要加语言前缀，不要把型号改成查询参数。

# 语言

产品页支持 26 种语言，和电池标签参考页一致：zh、en、de、fr、es、it、nl、pt、pl、sv、dk、fi、no、hr、bg、cs、et、el、hu、ga、lv、lt、mt、ro、sk、sl。

文案在 `app/src/i18n/`。新增一种语言要补全这套文案，不能只加一个空名字。

# 数据

产品资料只写在 `app/src/data/catalog.json`，正文以压缩包里的表格为准，不从别的网站抄。构建时把数据写进最终 HTML，打开网页时不再请求 JSON。改样式只改 `app/src/Page.tsx` 和 `app/src/styles.css`。不要为每个产品复制一套页面。

# 前端库

前端用到的 JavaScript 库走 npm，用 jsDelivr 加载，不要把库文件提交进仓库。地址写成 `https://cdn.jsdelivr.net/npm/包名@版本/文件`。PDF 预览用 `pdfjs-dist`。

点「预览」打开 `/pdfview.html?f=`。带 `download` 的链接仍然是下载，不要拦。

# 图片

页面上的图片先压缩再放进仓库。不要提交未压缩的原图，也不要把画册导出的 JPEG 直接拿去上线。

- 用 WebP。编码用 libwebp（`cwebp -q 95 -m 6 -sharp_yuv -metadata none`），或同等观感的高质量压缩（Squoosh、TinyPNG 这一档）。不要用会把产品边缘压糊的低质量设置。画册原图本身是 JPEG，不必再做无损，无损文件会大很多，也变不回更多细节。
- 画册裁出来的照片按原图像素放。不要为了刚好两倍显示宽度再缩小。两倍只是屏幕清晰度的下限。素材没有那么多像素时，用原图像素，不要放大。
- 换图之后改 `src`，并写上真实的 `width` 和 `height`。
