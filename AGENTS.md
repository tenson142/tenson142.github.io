# 公开仓库

这个仓库是公开的（`tenson142/tenson142.github.io`，https://tensonenergy.com/ ）。千万不要把访问令牌、密码、密钥、Cookie、`.env`、私钥提交进去。

# 产品路径

产品地址一旦发布就不能改。二维码会印出去，别人也会把链接分享出去，路径一变，旧链接就失效。

固定地址：

- `/products/` 产品列表。有标题，有一张可以复制的二维码。
- `/products/scan/` 产品列表扫描页。内容和列表页一样，没有标题，没有二维码。
- `/products/tc-1013/`、`/products/tc-1015/`、`/products/tc-1020/` 每个产品自己的页面，有标题，有指向该产品扫描页的二维码。
- `/products/tc-1013/scan/`、`/products/tc-1015/scan/`、`/products/tc-1020/scan/` 扫描打开的页面，没有标题。

以后加产品，路径用小写型号，例如 `/products/tc-1022/` 和 `/products/tc-1022/scan/`。发布之后永久保留，不要改名，不要加语言前缀，不要把型号改成查询参数。

# 语言

产品页支持 26 种语言，和电池标签参考页一致：zh、en、de、fr、es、it、nl、pt、pl、sv、dk、fi、no、hr、bg、cs、et、el、hu、ga、lv、lt、mt、ro、sk、sl。

文案在 `app/src/i18n/`。新增一种语言要补全这套文案，不能只加一个空名字。

# 数据

产品资料只写在 `app/src/data/catalog.json`。构建时把数据和默认语言写进最终 HTML，打开网页时不再请求 JSON。改样式只改 `app/src/Page.tsx` 和 `app/src/styles.css`。不要为每个产品复制一套页面。

# 图片

页面上的图片先压缩再放进仓库。不要提交未压缩的原图，也不要把画册导出的 JPEG 直接拿去上线。

- 用 WebP。编码用 libwebp（`cwebp -q 95 -m 6 -sharp_yuv -metadata none`），或同等观感的高质量压缩（Squoosh、TinyPNG 这一档）。不要用会把产品边缘压糊的低质量设置。画册原图本身是 JPEG，不必再做无损，无损文件会大很多，也变不回更多细节。
- 画册裁出来的照片按原图像素放。不要为了刚好两倍显示宽度再缩小。两倍只是屏幕清晰度的下限。素材没有那么多像素时，用原图像素，不要放大。
- 换图之后改 `src`，并写上真实的 `width` 和 `height`。
