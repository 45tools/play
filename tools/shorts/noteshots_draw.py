"""お絵描きのnote用画像 → note-img/draw/。python3 noteshots_draw.py（localhost:8770 で ~/projects/45tools を配信しておく）"""
import asyncio, os, math, json
from playwright.async_api import async_playwright
from studio import FONT_CSS, FONT_FILES, FONTS, INIT
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "..", "..", "note-img", "draw"); os.makedirs(OUT, exist_ok=True)
APP = "https://45tools.github.io/play/?preview=1"


def arc(cx, cy, rx, ry, a0, a1, n):
    return [(cx + rx * math.cos(a0 + (a1 - a0) * i / n), cy + ry * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 760}, device_scale_factor=2, locale="ja-JP")
        await ctx.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/css", body=FONT_CSS))
        await ctx.route("https://fonts.local/**", lambda r: r.fulfill(status=200, content_type="font/woff2", body=open(os.path.join(FONTS, FONT_FILES[r.request.url.rsplit("/", 1)[1]]), "rb").read()))
        await ctx.add_init_script(INIT % (5, "ja"))
        pg = await ctx.new_page(); J = lambda c: pg.evaluate(c)

        async def shot(n):
            await pg.wait_for_timeout(400); await pg.screenshot(path=f"{OUT}/{n}.png")

        async def ev(t, x, y, pid):
            await J(f"(()=>{{const c=document.querySelector('#drCv'),r=c.getBoundingClientRect(); c.dispatchEvent(new PointerEvent('{t}',{{clientX:r.left+{x}*r.width,clientY:r.top+{y}*r.height,pointerId:{pid},bubbles:true}}));}})()")

        async def stroke(pts, pid=1):
            await ev("pointerdown", *pts[0], pid)
            for x, y in pts[1:]: await ev("pointermove", x, y, pid)
            await ev("pointerup", *pts[-1], pid)

        async def dot(x, y):
            await ev("pointerdown", x, y, 9); await ev("pointerup", x, y, 9)

        async def setv(**kw):
            await J(f"(()=>{{const m=__b.MODS.draw; Object.assign(m.s,{json.dumps(kw)}); m.paintBar();}})()")

        await pg.goto(APP + "#draw"); await pg.wait_for_selector('[data-pane="draw"].act'); await pg.wait_for_timeout(800)
        await J("(()=>{localStorage.removeItem('p_draw_gal'); const m=__b.MODS.draw; Object.assign(m.s,{pp:'white',mr:'2',tool:'pen',col:0,sz:1,stp:0}); m.save(); m.refresh();})()")
        await shot("01_setup")
        await pg.click('#dock [data-act="start"]'); await pg.wait_for_timeout(500)
        # 左右の鏡で顔
        await stroke(arc(0.5, 0.42, 0.34, 0.24, -math.pi / 2, math.pi / 2, 36))
        await stroke(arc(0.66, 0.36, 0.05, 0.04, 0, 2 * math.pi, 16), 2)
        await stroke(arc(0.5, 0.46, 0.14, 0.09, 0, math.pi / 2, 10), 3)
        await setv(col=9, sz=2); await stroke([(0.72, 0.47), (0.73, 0.47)], 4)
        await shot("02_mirror")
        # 12方向
        await J("(()=>{const m=__b.MODS.draw; m.st.ops=[]; m.st.redo=[]; m.redraw();})()")
        await pg.click("#drMr"); await pg.click("#drMr")
        await setv(tool="rain", sz=1); await stroke([(0.52 + 0.3 * i / 40, 0.42 + 0.1 * math.sin(i / 3)) for i in range(41)], 5)
        await setv(tool="pen", col=7, sz=0); await stroke([(0.55 + 0.12 * math.cos(i / 4), 0.36 + 0.06 * math.sin(i / 2.5)) for i in range(30)], 6)
        await shot("03_kaleido")
        # ぬる・スタンプ・きらきら
        await pg.click('#drTools [data-t="fill"]'); await pg.click('#drCols [data-c="4"]'); await dot(0.06, 0.06)
        await pg.click('#drMr')
        await pg.click('#drTools [data-t="stamp"]'); await pg.click('#drCols [data-c="2"]'); await pg.click('#drTools [data-t="stamp"]')
        await dot(0.18, 0.86); await dot(0.82, 0.88)
        await pg.click('#drTools [data-t="star"]'); await pg.click('#drCols [data-c="8"]')
        await stroke([(0.25 + 0.5 * i / 30, 0.8 - 0.05 * math.sin(i / 5)) for i in range(31)], 7); await pg.wait_for_timeout(2500)
        await shot("04_tools")
        # 終わると絵が残る
        await J("__b.MODS.draw.quit()"); await pg.wait_for_timeout(2500)
        await shot("05_gallery")
        await b.close()
    print(sorted(os.listdir(OUT)))

asyncio.run(main())
