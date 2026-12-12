# 公开仓库

这个仓库是公开的（`tenson142/tenson142.github.io`，https://tensonenergy.com/ ）。千万不要把访问令牌、密码、密钥、Cookie、`.env`、私钥提交进去。

# 图片

页面上的图片先压缩再放进仓库。不要提交未压缩的原图，也不要把画册导出的 JPEG 直接拿去上线。

- 用 WebP。编码用 libwebp（`cwebp -q 95 -m 6 -sharp_yuv -metadata none`），或同等观感的高质量压缩（Squoosh、TinyPNG 这一档）。不要用会把产品边缘压糊的低质量设置。画册原图本身是 JPEG，不必再做无损，无损文件会大很多，也变不回更多细节。
- 画册裁出来的照片按原图像素放。不要为了刚好两倍显示宽度再缩小。两倍只是屏幕清晰度的下限。素材没有那么多像素时，用原图像素，不要放大。
- 换图之后改 `src`，并写上真实的 `width` 和 `height`。
