# 网页字体

字体通过网站本地的 WOFF2 文件加载。原文件和许可证来自 Google Fonts 仓库。

- [Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc) 的可变字体转为 `noto-serif-sc.woff2`。保留网页中的简体中文、地名和全角标点。许可证见 [notoserifsc-OFL.txt](notoserifsc-OFL.txt)。
- [Cormorant Garamond](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond) 的可变正体和斜体分别转为 `cormorant.woff2` 和 `cormorant-italic.woff2`，保留拉丁字母、扩展字母、组合音标和标点。许可证见 [cormorantgaramond-OFL.txt](cormorantgaramond-OFL.txt)。

## 更新中文字符

平时预览与发布不需要构建。后续增加文案时，未包含的字会回退到系统宋体。要重新生成精简字库，请使用安装了 FontTools 和 Brotli 的 Python，从上面的链接下载原始可变字体，并在项目根目录运行以下代码。将 `source` 指向下载的 TTF 路径。

```python
from pathlib import Path
import re
from fontTools import subset

source = Path.home() / "Downloads" / "NotoSerifSC[wght].ttf"
files = [Path("index.html"), *Path(".").glob("*.js")]
copy = "".join(file.read_text(encoding="utf-8-sig") for file in files)
chars = sorted(set(re.findall(r"[\u3000-\u30ff\u3400-\u9fff\uff01-\uffef]", copy)))
subset.main([
    str(source), "--text=" + "".join(chars), "--flavor=woff2", "--no-hinting",
    "--output-file=assets/fonts/noto-serif-sc.woff2",
])
```
