"""45 Play お絵描き（draw）の紹介ショート。
準備：python3 -m http.server 8770 --directory ~/projects/45tools ／ python3 -m http.server 8771 --directory ~/projects/45tools/play/tools/shorts
使い方：python3 draw_short.py ja|en|zh-Hant   （BGM=曲.mp3 でBGM入り）
"""
import asyncio, sys, os, json, math
import studio
studio.APP = APP = "http://localhost:8770/play/"
from studio import Studio

COL = "#13A8C9"
NAME = {"ja": "お絵描き", "en": "Draw", "zh-Hant": "畫畫"}
TAG = {"ja": "ひと筆で、万華鏡！", "en": "One stroke, a kaleidoscope!", "zh-Hant": "一筆變萬花筒！"}
END = {"ja": ("無料・広告なし・インストール不要", ["ひと息つきに", "子どもも大人も"], "毎週土曜、新しい遊びが増えます"),
       "en": ("Free · No ads · No install", ["Take a break", "For kids and grown-ups"], "A new game every Saturday"),
       "zh-Hant": ("免費・無廣告・免安裝", ["休息一下", "小孩大人都能玩"], "每週六新增遊戲")}
L = {
 "ja": ["45 Play、お絵描き。指でかく、かんたんお絵描きです。", "鏡を左右にすると、半分かくだけで、左右対称の顔に。",
        "12方向にすると、てきとうになぞるだけで、万華鏡のような模様になります。",
        "ぬりつぶし、スタンプ、きらきらペンも。", "再生ボタンで、かいた順にもう一度。かいた絵は保存もできます。",
        "45 Play。無料・広告なしで、ブラウザですぐ遊べます。"],
 "en": ["45 Play: Draw. Simple drawing with your finger.", "Turn on the left-right mirror, draw just one half, and you get a symmetric face.",
        "Switch to twelve-way, scribble anything, and it becomes a kaleidoscope.",
        "There's fill, stamps, and a sparkle pen too.", "Press play to watch your drawing again, stroke by stroke. You can save it, too.",
        "45 Play. Free, no ads, right in your browser."],
 "zh-Hant": ["45 Play，畫畫。用手指簡單畫畫。", "把鏡子設成左右，只畫一半，就變成左右對稱的臉。",
        "設成12方向，隨便畫一畫，就變成萬花筒般的圖案。",
        "還有填色、印章和閃亮筆。", "按播放鍵，按畫的順序再看一次。畫好的畫也能儲存。",
        "45 Play，免費、無廣告，用瀏覽器馬上就能玩。"],
}


async def setv(s, **kw):
    await s.js(f"(()=>{{const m=__b.MODS.draw; Object.assign(m.s,{json.dumps(kw)}); m.paintBar();}})()")


async def stroke(s, pts, per=2, pid=1):
    """pts は 0〜1 の座標。指を動かしながら1コマに per 点ずつ描く"""
    _, b = await s.box("#drCv")
    ev = lambda t, x, y: s.js(f"(()=>{{const c=document.querySelector('#drCv'),r=c.getBoundingClientRect(); c.dispatchEvent(new PointerEvent('{t}',{{clientX:r.left+{x}*r.width,clientY:r.top+{y}*r.height,pointerId:{pid},bubbles:true}}));}})()")
    x0, y0 = pts[0]
    await s.move_to(b["x"] + x0 * b["width"], b["y"] + y0 * b["height"], frames=6)
    await s.page.evaluate("window.__press&&__press()")
    await ev("pointerdown", x0, y0)
    for i, (x, y) in enumerate(pts[1:], 1):
        s.fx, s.fy = b["x"] + x * b["width"], b["y"] + y * b["height"]
        await ev("pointermove", x, y)
        if i % per == 0: await s.tick()
    await ev("pointerup", *pts[-1])
    await s.tick()


async def dot(s, x, y):
    _, b = await s.box("#drCv")
    await s.move_to(b["x"] + x * b["width"], b["y"] + y * b["height"], frames=6)
    await s.page.evaluate("window.__press&&__press()")
    for t in ("pointerdown", "pointerup"):
        await s.js(f"(()=>{{const c=document.querySelector('#drCv'),r=c.getBoundingClientRect(); c.dispatchEvent(new PointerEvent('{t}',{{clientX:r.left+{x}*r.width,clientY:r.top+{y}*r.height,pointerId:9,bubbles:true}}));}})()")
    await s.hold(0.25)


def arc(cx, cy, rx, ry, a0, a1, n):
    return [(cx + rx * math.cos(a0 + (a1 - a0) * i / n), cy + ry * math.sin(a0 + (a1 - a0) * i / n)) for i in range(n + 1)]


async def run(lang, bgm=None):
    T = L[lang]
    async with Studio(f"draw_{lang}", lang, COL) as s:
        await s.stage(f"__app({json.dumps(APP + '?preview=1')})"); await s.page.clock.run_for(1500); await s.page.wait_for_timeout(1200)
        tile = await s.page.frame(name="app").evaluate("TILE['draw']")
        await s.stage("__app('about:blank')")
        await s.scene("title")
        await s.stage(f"__card({json.dumps(f'<div class=chip><i>45</i>Play</div><div class=tile>{tile}</div><div class=big>{NAME[lang]}</div><div class=tag>{TAG[lang]}</div>')})")
        await s.say(T[0], caption=""); await s.wait_speech(0.3)
        await s.stage(f"__card(''); __title({json.dumps(NAME[lang])}); __finger(true)")
        await s.stage(f"__app({json.dumps(APP + '?preview=1#draw')})")
        await s.page.clock.run_for(1500); await s.page.wait_for_timeout(1500)
        await s.page.frame(name="app").wait_for_selector('[data-pane="draw"].act', timeout=15000)
        await s.js("(()=>{localStorage.removeItem('p_draw_gal'); const m=__b.MODS.draw; Object.assign(m.s,{pp:'white',mr:'2',tool:'pen',col:0,sz:1,stp:0}); m.save(); m.refresh();})()")
        # 左右の鏡で顔
        await s.scene("face")
        await s.say(T[1]); await s.hold(0.3)
        await s.tap('#dock [data-act="start"]', after=0.4)
        await stroke(s, arc(0.5, 0.42, 0.34, 0.24, -math.pi / 2, math.pi / 2, 36), per=3)          # 顔の右半分
        await stroke(s, arc(0.66, 0.36, 0.05, 0.04, 0, 2 * math.pi, 16), per=3)                    # 目
        await stroke(s, arc(0.5, 0.46, 0.14, 0.09, 0, math.pi / 2, 10), per=2)                     # 口
        await setv(s, col=9, sz=2)
        await stroke(s, [(0.72, 0.47), (0.73, 0.47)], per=1)                                      # ほっぺ
        await s.wait_speech(0.5)
        # 12方向の万華鏡
        await s.scene("kaleido")
        await s.js("(()=>{const m=__b.MODS.draw; m.st.ops=[]; m.st.redo=[]; m.redraw();})()")
        await s.tap("#drMr", after=0.2); await s.tap("#drMr", after=0.2)
        await setv(s, tool="rain", sz=1)
        await s.say(T[2])
        await stroke(s, [(0.52 + 0.3 * i / 40, 0.42 + 0.1 * math.sin(i / 3)) for i in range(41)], per=2, pid=2)
        await setv(s, tool="pen", col=7, sz=0)
        await stroke(s, [(0.55 + 0.12 * math.cos(i / 4), 0.36 + 0.06 * math.sin(i / 2.5)) for i in range(30)], per=2, pid=3)
        await s.wait_speech(0.6)
        # ぬる・スタンプ・きらきら
        await s.scene("tools")
        await s.say(T[3])
        await s.tap('#drTools [data-t="fill"]', after=0.1); await s.tap('#drCols [data-c="4"]', after=0.1)
        await dot(s, 0.06, 0.06)
        await s.tap('#drMr', after=0.1)  # 12 → なし
        await s.tap('#drTools [data-t="stamp"]', after=0.1); await s.tap('#drCols [data-c="2"]', after=0.1)
        await s.tap('#drTools [data-t="stamp"]', after=0.1)  # ハート
        await dot(s, 0.18, 0.86); await dot(s, 0.82, 0.88)
        await s.tap('#drTools [data-t="star"]', after=0.1); await s.tap('#drCols [data-c="8"]', after=0.1)
        await stroke(s, [(0.25 + 0.5 * i / 30, 0.8 - 0.05 * math.sin(i / 5)) for i in range(31)], per=2, pid=4)
        await s.wait_speech(0.3)
        # 再生
        await s.scene("replay")
        await s.say(T[4]); await s.hold(0.3)
        await s.tap("#drPlay", after=0.2)
        while await s.js("!!(__b.MODS.draw.st&&__b.MODS.draw.st.play)"):
            await s.tick()
        await s.wait_speech(0.5)
        await s.js("__b.MODS.draw.quit()")
        await s.scene("end")
        await s.stage("__finger(false); __cap('')")
        x, pills, wk = END[lang]
        html = (f'<div class=chip><i>45</i>Play</div><div class=tag>{x}</div><div class=url>45tools.github.io/play</div>'
                f'<div class=pills>{"".join(f"<span>{p}</span>" for p in pills)}</div><div class=small>{wk}</div>')
        await s.stage(f"__card({json.dumps(html)})")
        await s.say(T[-1], caption=""); await s.wait_speech(0.8)
    return s.finish(bgm)


if __name__ == "__main__":
    print(asyncio.run(run(sys.argv[1], os.environ.get("BGM"))))
