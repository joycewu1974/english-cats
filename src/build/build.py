# 把 index.html + sentences.js + parts/*.js 合成 dist/app.html（GitHub 自動更新讀這個檔）
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root/"index.html").read_text()
sent = (root/"sentences.js").read_text()
for p in sorted((root/"parts").glob("lv*.js")):
    sent += "\n" + p.read_text()
app = html.replace('<script src="sentences.js"></script>', "<script>\n"+sent+"\n</script>")
adv = (root/"advanced.js").read_text() if (root/"advanced.js").exists() else ""
app = app.replace('<script src="advanced.js"></script>', "<script>\n"+adv+"\n</script>")
(root.parent/"app.html").write_text(app)
print("app.html", len(app))
# GitHub Pages 直接用 index.html
(root.parent/"index.html").write_text(app)
