# 公开仓库

这个仓库是公开的（`tenson142/tenson142.github.io`，https://tensonenergy.com/ ）。千万不要把访问令牌、密码、密钥、Cookie、`.env`、私钥提交进去。

# 图片

页面上的图片先压缩再放进仓库。不要提交未压缩的原图，也不要把画册导出的 JPEG 直接拿去上线。

- 用 WebP。编码用 libwebp（`cwebp -q 80 -m 6 -sharp_yuv -metadata none`），或同等质量的压缩（Squoosh、TinyPNG 这一档）。不要用会把产品边缘压糊的低质量设置。
- 像素按页面上最大显示宽度的 2 倍来留。版心是 1120px，全宽图大约 2240px 宽就够。比显示区域小的图，按它自己那一栏的 2 倍算。
- 画册或素材本身没有那么多像素时，用原图像素，不要放大。
- 换图之后改 `src`，并写上真实的 `width` 和 `height`。
