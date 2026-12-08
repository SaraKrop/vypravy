# Generátor ilustrací ve stylu „Linka“ -> scenes.js
# Každý motiv: skvrna (třída bl), kresba linkou (g.ln) a zlatý akcent (třída ac).
# Barvy dodává CSS přes proměnné (--sbg pozadí, --sbl skvrna, --sink linka, --sacc zlatá),
# takže obrázky ladí s délkou výpravy a přepínají se s denním a nočním vzhledem.
import json, pathlib, re
def circ(cx,cy,r): return f'M{cx-r:g} {cy:g} a{r:g} {r:g} 0 1 0 {2*r:g} 0 a{r:g} {r:g} 0 1 0 {-2*r:g} 0 '

def bl(cx, cy, rx, ry): return f'<ellipse class="bl" cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"/>'
def blr(x, y, w, h, r=8): return f'<rect class="bl" x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/>'
def sun(cx, cy, r=14): return f'<circle class="ac" cx="{cx}" cy="{cy}" r="{r}"/>'
def acp(d): return f'<path class="ac" d="{d}"/>'
def tree(x, y, h=22): return f'M{x} {y} l{h*.36:.1f} {-h} l{h*.36:.1f} {h} M{x+h*.36:.1f} {y} v6 '
def pine(x, y, h=30): return f'M{x} {y} l{h*.3:.1f} {-h} l{h*.3:.1f} {h}z M{x+h*.08:.1f} {y-h*.35:.1f} h{h*.44:.1f} M{x+h*.3:.1f} {y} v6 '
def ground(y=150, a=30, b=290): return f'M{a} {y} H{b} '
def spark(x, y): return f'M{x} {y} v6 M{x-3} {y+3} h6 '
def hill(y=150): return f'M20 {y} C90 {y-30} 130 {y-28} 170 {y-30} S260 {y-24} 300 {y} '
def steam(xs, y=80): return ''.join(f'M{x} {y} q-6-9 0-16 q6-8 0-16 ' for x in xs)
def cup(x, y, w=40, h=36):  # hrnek s uchem, (x,y) levý horní roh
    return f'M{x} {y} h{w} l-4 {h-6} q-1 6 -7 6 h-{w-22} q-6 0 -7 -6z M{x+w-2} {y+8} h6 a8 8 0 0 1 0 16 h-8 '
def window(x, y, w, h): return f'M{x} {y} h{w} v{h} h-{w}z M{x+w/2} {y} v{h} M{x} {y+h/2} h{w} '

M = {}
def motif(name):
    def deco(f): M[name] = f; return f
    return deco

@motif('castle')
def _():
    return (bl(160,120,120,40)+sun(232,52,18),
        hill(150)+'M118 124 V84 h8 v-8 h6 v8 h8 v-8 h6 v8 h8 v-12 l8 -10 l8 10 v12 h8 v-8 h6 v8 h8 V124 M152 124 v-14 a8 8 0 0 1 16 0 v14 M174 62 v-14 l10 4 -10 4 '
        +tree(40,146)+tree(62,150)+tree(252,148)+tree(274,150), '')
@motif('chateau')
def _():
    return (bl(160,118,124,36)+sun(60,48,12),
        ground(146)+'M92 146 V98 h136 V146 M92 98 l20 -14 h96 l20 14 M140 84 l20 -20 l20 20 M160 64 v-10 M104 112 v14 M120 112 v14 M200 112 v14 M216 112 v14 M150 146 v-22 a10 10 0 0 1 20 0 v22 M60 146 v-20 a8 8 0 0 1 16 0 v20 M244 146 v-20 a8 8 0 0 1 16 0 v20 ',
        acp('M160 64 l-6 -2 v-8 l6 2z'))
@motif('town')
def _():
    return (bl(160,122,128,32)+sun(252,46,11),
        ground(148)+'M60 148 V108 l18 -16 l18 16 V148 M96 148 V96 l16 -14 l16 14 V148 M128 148 V64 l14 -22 l14 22 V148 M156 148 V102 l20 -18 l20 18 V148 M196 148 V112 l16 -14 l16 14 V148 M228 148 V100 l18 -16 l18 16 V148 M142 42 v-10 M137 37 h10 M72 120 h12 v10 h-12z M106 108 h12 v10 h-12z M168 116 h12 v10 h-12z M208 124 h8 v10 h-8z M240 114 h12 v10 h-12z M136 148 v-16 h12 v16 ',
        '<circle class="ac" cx="142" cy="78" r="5"/>')
@motif('river')
def _():
    return (bl(160,130,118,26)+sun(244,46,13),
        'M20 132 q30-8 60 0 t60 0 t60 0 t60 0 t60 0 M40 152 q30-6 60 0 t60 0 t60 0 t60 0 M70 132 C100 96 220 96 250 132 M90 132 v-20 M120 132 v-30 M160 132 v-34 M200 132 v-30 M230 132 v-20 M84 112 C110 92 210 92 236 112 '
        +tree(28,124)+tree(270,124), '')
@motif('boat')
def _():
    return (bl(160,128,100,28)+sun(240,52),
        'M20 140 q30-8 60 0 t60 0 t60 0 t60 0 t60 0 M40 158 q30-6 60 0 t60 0 t60 0 t60 0 M118 126 h84 l-12 14 h-60z M160 126 V76 l30 40 h-30 M60 100 q12-8 24 0 M240 90 q10-6 20 0 ', '')
@motif('kayak')
def _():
    return (bl(160,130,110,24)+sun(70,50,12),
        'M20 136 q30-8 60 0 t60 0 t60 0 t60 0 t60 0 M50 156 q30-6 60 0 t60 0 t60 0 M104 130 q56 12 112 0 q-56 -10 -112 0z M150 128 l-14 -26 M136 102 l-10 -4 M136 102 l2 -10 M178 128 l14 -26 M192 102 l10 -4 M192 102 l-2 -10 M126 98 l40 -12 M172 86 l40 12 '
        +tree(250,124,30)+tree(276,126,24), '')
@motif('waterfall')
def _():
    return (bl(160,126,110,34)+sun(250,44,11),
        'M90 150 V70 q20 -16 40 -6 q20 -14 40 -4 q20 -10 40 4 V150 M130 64 v86 M150 62 v88 M170 64 v86 M120 150 q10 -8 20 0 t20 0 t20 0 t20 0 M60 150 h200 '
        +tree(40,148,34)+tree(262,148,30), '')
@motif('pond')
def _():
    duck=lambda x,y: f'M{x+4} {y-10} q-6 10 2 16 q10 6 26 0 q8 -4 10 -12 q-8 4 -16 0 q-6 -2 -10 -10 M{x+8} {y-14} m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M{x+3} {y-15} l-7 2 l7 2 '
    return (bl(160,128,120,26)+sun(60,48,12),
        'M40 132 q120 -16 240 0 M60 146 q100 -8 200 0 '+duck(120,130)+duck(184,134)+'M60 132 v-34 M66 132 v-26 M254 132 v-30 M260 132 v-22 M56 98 q4 -8 8 0 M250 102 q4 -8 8 0 ', '')
@motif('swim')
def _():
    return (bl(160,128,120,28)+sun(240,46,15),
        'M20 132 q30-8 60 0 t60 0 t60 0 t60 0 t60 0 M30 150 q30-6 60 0 t60 0 t60 0 t60 0 M153 118 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M136 128 q8 -22 26 -14 M168 120 q10 2 18 8 M40 120 h50 M50 120 v12 M80 120 v12 M214 128 a14 6 0 1 0 28 0 a14 6 0 1 0 -28 0 ',
        acp('M214 128 a14 6 0 0 1 28 0 h-8 a6 3 0 0 0 -12 0z'))
@motif('lookout')
def _():
    return (bl(160,110,96,40)+sun(232,48),
        'M30 150 C90 128 130 120 170 122 S260 134 290 150 M146 124 L156 50 h12 L178 124 M150 98 h24 M153 76 h18 M147 120 l28-26 M175 120 l-28-26 M150 50 h24 l-12-12z '
        +tree(60,146)+tree(230,142)+tree(252,146), '')
@motif('forest')
def _():
    return (bl(160,128,110,30),
        pine(40,150,44)+pine(76,150,58)+pine(220,150,50)+pine(256,150,38)+ground(150)+'M150 150 v-12 M140 138 q10-16 20 0z M176 150 v-8 M169 142 q7-11 14 0z M196 110 c4-6 10-6 12 0 ',
        '<circle class="ac" cx="150" cy="134" r="4"/>')
@motif('autumn')
def _():
    return (bl(160,110,88,46),
        ground(150)+'M160 150 V96 M160 112 l-18 -14 M160 104 l16 -12 M160 92 c-30 0 -40 -30 -16 -40 c4 -18 28 -18 34 -4 c22 -2 26 26 8 34 c-4 8 -16 10 -26 10z '
        +''.join(f'M{x} {y} q6 -6 12 0 q-6 6 -12 0z ' for x,y in [(100,120),(214,108),(232,136),(84,144)]),
        ''.join(acp(f'M{x} {y} q6 -6 12 0 q-6 6 -12 0z') for x,y in [(100,120),(232,136)]))
@motif('mountains')
def _():
    return (bl(170,120,120,40)+sun(250,44,12),
        'M20 150 L100 64 L140 104 L190 48 L300 150 M100 64 l14 16 l-10 -2 l-10 10 l-8 -12 M190 48 l18 22 l-12 -4 l-8 8 l-10 -12 M40 150 h240 '+tree(60,150,20)+tree(78,150,26)+tree(240,150,24), '')
@motif('rocks')
def _():
    return (bl(160,124,116,32)+sun(256,44,11),
        ground(150)+'M70 150 V80 q8 -14 18 -4 l6 74 M104 150 V60 q12 -16 24 0 V150 M140 150 V90 q8 -10 16 0 V150 M180 150 V70 q12 -18 26 -2 l2 82 M220 150 V96 q8 -10 16 0 V150 M112 90 h10 M188 100 h12 '
        +tree(40,150,24)+tree(254,150,28), '')
@motif('cave')
def _():
    return (bl(160,124,110,34),
        ground(150)+'M60 150 C60 70 110 50 160 50 C210 50 260 70 260 150 M110 150 C110 104 132 90 160 90 C188 90 210 104 210 150 M150 128 h20 v14 h-20z M154 128 v-6 h12 v6 M160 122 v-6 ',
        '<circle class="ac" cx="160" cy="135" r="12" opacity=".5"/>')
@motif('vineyard')
def _():
    return (bl(160,120,120,36)+sun(70,46,13),
        'M20 150 C100 110 220 110 300 150 '+''.join(f'M{40+i*30} {150-i*0} v-0 ' for i in range(1))+''.join(f'M{x} {y} v-16 M{x-6} {y-10} q6 -6 12 0 ' for x,y in [(70,142),(100,132),(130,126),(160,124),(190,126),(220,132),(250,142)])+'M210 96 h36 v22 h-36z M206 96 l22 -14 l22 14 M224 118 v-10 h8 v10 ', '')
@motif('picnic')
def _():
    return (bl(160,134,112,26)+sun(70,48),
        ground(150)+'M96 150 l26-26 h76 l26 26z M122 124 l-8 26 M160 124 v26 M198 124 l8 26 M138 116 h44 v8 h-44z M144 116 q16-14 32 0 M200 112 v-14 M196 98 h8 l-1 14 h-6z '+tree(40,146,30)+tree(264,146,38), '')
@motif('homepicnic')
def _():
    return (blr(70,40,180,96,10),
        'M60 140 h200 M84 140 l20 -18 h112 l20 18 M110 122 l-6 18 M160 122 v18 M210 122 l6 18 M132 114 h24 v8 h-24z M176 104 v18 M172 104 h8 M120 52 h80 v52 h-80z M160 52 v52 M120 78 h80 M70 140 v-40 M250 140 v-40 ',
        '<circle class="ac" cx="176" cy="98" r="6" opacity=".7"/>')
@motif('bike')
def _():
    return (bl(160,122,104,36)+sun(250,50),
        ground(152)+'M114 130 a20 20 0 1 0 0.1 0 M206 130 a20 20 0 1 0 0.1 0 M114 130 l24-34 h44 l24 34 M138 96 l22 34 h-46 M160 130 l22-34 M132 88 h14 M180 96 l-4-12 h12 ', '')
@motif('car')
def _():
    return (bl(160,126,116,30)+sun(70,46,12),
        'M20 150 h280 M100 136 v-14 l14 -20 h70 l22 20 h14 v14 z M118 102 l-8 20 h44 v-20z M160 102 v20 h40 l-18 -20z M126 142 a10 10 0 1 0 0.1 0 M206 142 a10 10 0 1 0 0.1 0 M230 150 l20 -40 l20 40 M60 150 l14 -30 l14 30 ', '')
@motif('train')
def _():
    return (bl(160,124,120,30)+sun(250,44,12),
        'M20 146 h280 M30 152 h260 M80 140 v-40 h60 v40z M140 140 v-30 h50 v30z M190 140 v-30 h50 v30z M90 108 h16 v12 h-16z M114 108 h16 v12 h-16z M150 116 h12 v10 h-12z M168 116 h12 v10 h-12z M200 116 h12 v10 h-12z M218 116 h12 v10 h-12z M96 100 v-14 h12 v14 M102 82 q-4 -8 4 -12 q-2 -6 6 -8 ', '')
@motif('cook')
def _():
    return (bl(160,124,92,36),
        ground(152)+'M126 104 h68 v26 q0 10 -10 10 h-48 q-10 0 -10 -10z M120 104 h80 M154 96 h12 M134 152 l16-12 M186 152 l-16-12 M140 140 l40 12 M180 140 l-40 12 '+steam([144,160,176],88),
        acp('M150 150 q10-16 20 0z'))
@motif('pancake')
def _():
    return (bl(160,126,100,32)+sun(250,46,11),
        ground(150)+'M110 132 h100 M120 132 a40 10 0 0 0 80 0 M210 130 l40 -10 M140 120 q20 -8 40 0 M134 150 l14 -14 M186 150 l-14 -14 M150 136 l20 14 M170 136 l-20 14 '+steam([150,170],108),
        acp('M136 122 q24 -10 48 0 q-24 6 -48 0z'))
@motif('bake')
def _():
    return (bl(160,126,96,34),
        ground(150)+'M108 150 v-30 q0-6 6-6 h92 q6 0 6 6 v30 M124 114 c0-22 72-22 72 0 M140 104 q4-8 10 0 q6-8 12 0 q6-8 12 0 M226 150 v-22 h22 v22 M226 134 h22 ',
        '<circle class="ac" cx="150" cy="92" r="5"/>')
@motif('cake')
def _():
    return (bl(160,124,90,38),
        ground(150)+'M116 150 v-34 h88 v34 M116 126 q11 8 22 0 t22 0 t22 0 t22 0 M128 150 v-8 M192 150 v-8 M150 116 v-18 M170 116 v-18 M150 98 q-3 -6 0 -10 q3 4 0 10 M170 98 q-3 -6 0 -10 q3 4 0 10 ',
        acp('M150 96 q-3 -6 0 -10 q3 4 0 10z')+acp('M170 96 q-3 -6 0 -10 q3 4 0 10z'))
@motif('icecream')
def _():
    return (bl(160,112,80,46)+sun(240,46,11),
        ground(152)+'M140 96 l20 56 l20 -56 M146 112 l26 -10 M150 126 l18 -8 M140 96 a12 12 0 0 1 4 -20 a16 16 0 0 1 32 0 a12 12 0 0 1 4 20z M160 64 q4 -8 10 -4 ',
        '<circle class="ac" cx="166" cy="62" r="5"/>')
@motif('pizza')
def _():
    return (bl(160,118,96,40),
        ground(150)+'M100 140 h120 M160 60 L110 140 M160 60 L210 140 M124 118 q36 10 72 0 M146 96 a5 5 0 1 0 0.1 0 M168 110 a5 5 0 1 0 0.1 0 M152 124 a5 5 0 1 0 0.1 0 ',
        acp('M160 64 L118 132 q42 10 84 0z'))
@motif('sushi')
def _():
    return (bl(160,124,100,32),
        ground(148)+'M90 140 h140 v8 h-140z M110 140 v-18 a14 6 0 0 1 28 0 v18 M150 140 v-18 a14 6 0 0 1 28 0 v18 M196 116 l30 -40 M206 116 l30 -40 M110 122 a14 6 0 0 0 28 0 M150 122 a14 6 0 0 0 28 0 ',
        '<ellipse class="ac" cx="124" cy="122" rx="7" ry="3"/>')
@motif('chocolate')
def _():
    return (bl(160,122,96,36),
        ground(150)+'M110 140 h60 v-50 h-60z M110 106 h60 M110 122 h60 M130 90 v50 M150 90 v50 M180 140 a14 14 0 1 0 0.1 0 M196 140 a14 14 0 1 0 0.1 0 M190 112 a8 8 0 1 0 0.1 0 ',
        acp('M110 90 h60 l-6 -10 h-48z'))
@motif('market')
def _():
    return (bl(160,122,116,34)+sun(250,44,11),
        ground(150)+'M90 150 V98 M230 150 V98 M80 98 h160 l-10 -24 h-140z M80 98 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 q10 10 20 0 M104 150 v-26 h112 v26 M116 124 a6 6 0 1 1 0.1 0 M136 124 a6 6 0 1 1 0.1 0 M196 124 h14 v-8 h-14z ',
        '<circle class="ac" cx="160" cy="118" r="6"/>')
@motif('beer')
def _():
    return (bl(168,122,90,38),
        ground(150)+'M120 150 v-56 h40 v56z M160 104 h10 a10 10 0 0 1 0 20 h-10 M116 94 q4-12 14-8 q6-10 16-4 q10-6 16 6 M180 150 v-50 h36 v50z M216 110 h9 a9 9 0 0 1 0 18 h-9 M176 100 q4-10 12-6 q6-8 14-2 q8-4 14 6 M132 110 v26 M146 110 v26 M192 114 v24 M204 114 v24 ', '')
@motif('pub')
def _():
    return (blr(60,46,200,90,10),
        'M60 150 h200 M70 120 h180 M80 120 v30 M240 120 v30 M110 120 v-30 h8 v30 M124 120 v-30 h8 v30 M106 90 h30 M170 118 v-22 h20 v22 M190 102 h6 a6 6 0 0 1 0 12 h-6 M168 96 q4-6 10-4 q4-4 10 0 M210 60 a12 12 0 1 0 0.1 0 M210 48 v12 l6 4 ',
        '<rect class="ac" x="171" y="100" width="18" height="16" opacity=".5"/>')
@motif('wine')
def _():
    return (bl(170,116,86,40),
        ground(150)+'M128 70 h36 q2 34 -18 38 q-20 -4 -18 -38z M146 108 v34 M132 146 h28 M196 92 q8-10 16 0 '+''.join(f'M{x} {y} a6 6 0 1 0 0.1 0 ' for x,y in [(196,102),(210,102),(203,113),(189,113),(217,113),(196,124),(210,124),(203,135)]),
        acp('M132 88 h28 q-2 18 -14 19 q-12 -1 -14 -19z'))
@motif('cafe')
def _():
    return (bl(160,108,58,58)+'<circle class="ac" cx="196" cy="76" r="10"/>',
        'M116 92 h88 l-8 50 q-2 8 -10 8 h-52 q-8 0 -10 -8Z M204 102 h8 a12 12 0 0 1 0 24 h-12 M96 156 h128 '+steam([134,160,186],80)+'M160 112 c-6-8-16 0 0 10 c16-10 6-18 0-10z M30 140 h30 M260 140 h30 ', '')
@motif('tea')
def _():
    return (bl(160,118,96,38),
        ground(150)+'M100 150 v-0 M110 120 h60 v18 q0 12 -12 12 h-36 q-12 0 -12 -12z M170 124 h8 a8 8 0 0 1 0 16 h-8 M190 150 v-28 q0 -10 10 -10 h20 q10 0 10 10 v28z M230 124 l14 -10 M198 112 q12 -12 24 0 M210 102 v-6 '+steam([128,150],104),
        '<circle class="ac" cx="210" cy="132" r="5"/>')
@motif('punch')
def _():
    return (bl(160,120,90,38)+'<circle class="ac" cx="216" cy="120" r="12" opacity=".6"/>',
        ground(150)+'M126 96 h52 l-4 50 q-1 6 -7 6 h-30 q-6 0 -7 -6z M178 106 h8 a10 10 0 0 1 0 20 h-10 M204 120 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 M216 108 v24 M204 120 h24 M100 150 l8 -12 l8 12 '+steam([140,156,172],86), '')
@motif('home')
def _():
    return (blr(72,26,176,104,8)+'<circle class="ac" cx="104" cy="96" r="16"/>',
        'M72 26 h176 v104 h-176z M160 26 v104 M72 78 h176 M60 130 h200 M98 128 v-20 h12 v20 M104 108 q-4-6 0-12 q4 6 0 12 M190 128 v-16 h16 v16 M206 114 h3 a4 4 0 0 1 0 8 h-3 M216 128 v-16 h16 v16 M232 114 h3 a4 4 0 0 1 0 8 h-3 M200 46 a10 10 0 1 0 8 16 a8 8 0 1 1 -8 -16z M40 160 h240 ', '')
@motif('talk')
def _():
    return (bl(160,112,104,40),
        ground(150)+'M90 60 h70 a10 10 0 0 1 10 10 v20 a10 10 0 0 1 -10 10 h-50 l-14 12 v-12 h-6 a10 10 0 0 1 -10 -10 v-20 a10 10 0 0 1 10 -10z M184 80 h50 a10 10 0 0 1 10 10 v14 a10 10 0 0 1 -10 10 h-4 v10 l-12 -10 h-34 a10 10 0 0 1 -10 -10 v-14 a10 10 0 0 1 10 -10z M110 80 h40 M200 97 h28 '+cup(112,122,26,24)+cup(180,122,26,24),
        acp('M98 66 h60 v24 h-60z'))
@motif('letter')
def _():
    return (bl(160,116,90,40),
        ground(150)+'M104 144 l12 -64 h88 l-12 64z M124 96 h58 M122 108 h52 M120 120 h56 M118 132 h30 M214 72 l-36 66 M214 72 l6 4 l-36 66 l-6 -4 M230 150 q4 -14 14 -10 q10 -4 14 10 ',
        acp('M238 132 c-6 -8 4 -14 8 -6 c4 -8 14 -2 8 6 l-8 8z'))
@motif('books')
def _():
    return (bl(160,122,96,36),
        ground(150)+'M110 150 v-14 h100 v14 M116 136 v-14 h90 v14 M106 122 v-14 h96 v14 M140 108 v-40 h14 v40 M156 108 v-46 h14 v46 M172 108 l10 -38 l14 4 l-10 34 M146 74 h4 M162 70 h4 ',
        '<rect class="ac" x="156" y="62" width="14" height="46" opacity=".55"/>')
@motif('paint')
def _():
    return (bl(160,112,92,42),
        ground(150)+'M130 150 l20 -100 M190 150 l-20 -100 M160 50 v100 M116 70 h88 v54 h-88z M130 110 q16 -24 30 -6 q14 -18 30 2 M216 150 v-20 a10 6 0 0 1 20 0 v20 M226 126 l10 -30 ',
        '<circle class="ac" cx="186" cy="86" r="8"/>')
@motif('photo')
def _():
    return (bl(160,116,90,40),
        ground(150)+'M106 82 h108 v58 h-108z M140 82 l8 -12 h24 l8 12 M160 111 a20 20 0 1 0 0.1 0 M160 111 a10 10 0 1 0 0.1 0 M196 92 h10 M60 70 l10 6 M250 70 l-10 6 M160 50 v8 ',
        '<rect class="ac" x="194" y="90" width="12" height="6"/>')
@motif('museum')
def _():
    return (bl(160,118,116,36),
        ground(150)+'M90 150 v-6 h140 v6 M96 144 v-48 M120 144 v-48 M148 144 v-48 M172 144 v-48 M200 144 v-48 M224 144 v-48 M86 96 h148 M86 96 l74 -36 l74 36 M100 90 h120 ',
        '<circle class="ac" cx="160" cy="80" r="6"/>')
@motif('theatre')
def _():
    return (bl(160,100,80,40),
        'M40 30 q20 60 0 130 M280 30 q-20 60 0 130 M40 30 h240 M60 30 q10 50 0 100 M260 30 q-10 50 0 100 M124 80 h34 v16 a17 17 0 0 1 -34 0z M134 90 l4 2 M148 90 l-4 2 M134 104 q7 6 14 0 M166 88 h34 v16 a17 17 0 0 1 -34 0z M176 98 l4 -2 M190 98 l-4 -2 M176 114 q7 -6 14 0 M70 150 h180 ',
        acp('M124 80 h34 v16 a17 17 0 0 1 -34 0z'))
@motif('movie')
def _():
    return (bl(160,110,100,42),
        ground(150)+'M100 56 h120 v74 h-120z M144 130 l-6 20 M176 130 l6 20 M150 82 v26 l22-13z M234 150 l6-30 h24 l6 30z M236 120 q4-10 10-4 q4-8 10 0 q6-4 8 4 ',
        '<circle class="ac" cx="250" cy="112" r="5"/>')
@motif('music')
def _():
    return (bl(160,114,96,40),
        ground(150)+'M120 140 a18 14 0 1 0 36 0 a18 14 0 1 0 -36 0 M126 126 a12 10 0 1 1 24 0 M138 128 l40 -60 M174 66 l10 -6 l4 6 l-10 6 M138 140 a4 4 0 1 0 0.1 0 M200 70 v34 M200 70 l20 -6 v34 M196 104 a5 4 0 1 0 0.1 0 M216 98 a5 4 0 1 0 0.1 0 ',
        acp('M120 140 a18 14 0 0 0 36 0z'))
@motif('dance')
def _():
    return (bl(160,118,96,38),
        ground(150)+'M120 150 q0 -16 10 -24 l12 -4 q8 0 8 8 v20z M170 150 v-20 q0 -8 8 -8 l14 4 q10 8 10 24z M146 150 l6 -12 M200 70 v30 M200 70 l20 -6 v30 M196 100 a5 4 0 1 0 0.1 0 M216 94 a5 4 0 1 0 0.1 0 M100 80 l6 6 M110 70 l2 8 ',
        '<circle class="ac" cx="226" cy="58" r="5"/>')
@motif('karaoke')
def _():
    return (bl(160,116,90,40),
        ground(150)+'M152 60 a14 14 0 1 1 28 0 v16 a14 14 0 1 1 -28 0z M166 90 v30 M152 120 h28 M140 72 q0 30 26 30 q26 0 26 -30 M210 70 v30 M210 70 l18 -6 v30 M206 100 a5 4 0 1 0 0.1 0 M224 94 a5 4 0 1 0 0.1 0 ',
        acp('M152 60 a14 14 0 1 1 28 0 v6 h-28z'))
@motif('games')
def _():
    return (bl(160,124,104,34),
        ground(150)+'M80 150 l30-34 h100 l30 34z M110 116 l10 34 M210 116 l-10 34 M120 130 h80 M138 90 h18 v18 h-18z M144 96 v0.1 M150 102 v0.1 M108 140 l6-10 l6 10z M212 140 v-12 ',
        '<rect class="ac" x="166" y="96" width="18" height="18" rx="4" transform="rotate(14 175 105)"/>')
@motif('puzzle')
def _():
    return (bl(160,118,90,40),
        ground(150)+'M110 80 h30 a8 8 0 1 1 16 0 h30 v30 a8 8 0 1 0 0 16 v24 h-76z M186 110 h30 v40 h-30 M150 150 v-24 a8 8 0 1 1 0 -16 v-30 ',
        acp('M186 110 h30 v40 h-30 v-12 a8 8 0 1 0 0 -16z'))
@motif('cards')
def _():
    return (bl(160,118,90,40),
        ground(150)+'M120 70 h44 v64 h-44z M150 76 l40 6 l-8 60 l-40 -6 M130 82 v0.1 M154 126 v0.1 M142 98 c-4 -6 4 -10 0 -4 ',
        acp('M138 100 c-6 -8 4 -14 4 -6 c0 -8 10 -2 4 6 l-4 6z'))
@motif('escape')
def _():
    return (bl(160,116,90,40),
        ground(150)+'M130 150 v-80 h60 v80 M176 112 a4 4 0 1 0 0.1 0 M210 90 a10 10 0 1 0 0.1 0 M220 90 h30 M240 90 v8 M248 90 v6 M100 150 v-30 ',
        '<circle class="ac" cx="210" cy="90" r="6"/>')
@motif('bowling')
def _():
    return (bl(160,120,100,34),
        ground(150)+'M190 150 q-8 -20 -2 -36 q-4 -8 0 -14 q4 -8 8 0 q4 6 0 14 q6 16 -2 36z M216 150 q-8 -20 -2 -36 q-4 -8 0 -14 q4 -8 8 0 q4 6 0 14 q6 16 -2 36z M110 128 a22 22 0 1 0 0.1 0 M104 120 v0.1 M112 116 v0.1 M108 128 v0.1 ',
        acp('M187 112 h14 v4 h-14z'))
@motif('minigolf')
def _():
    return (bl(160,128,110,26)+sun(70,46,12),
        'M40 140 q120 -14 240 0 M200 136 v-60 l24 8 l-24 8 M120 140 a6 6 0 1 0 0.1 0 M80 150 l40 -30 M120 120 l4 -4 M196 136 a6 3 0 1 0 8 0 ',
        acp('M200 76 l24 8 l-24 8z'))
@motif('yoga')
def _():
    return (bl(160,122,96,34)+sun(240,50,12),
        ground(150)+'M100 146 h120 l-6 6 h-108z M160 70 a8 8 0 1 0 0.1 0 M160 86 v30 M160 96 l-24 -16 M160 96 l24 -16 M160 116 l-20 26 M160 116 l20 26 M90 120 q10 -16 20 0 q-10 6 -20 0 ', '')
@motif('walk')
def _():
    return (bl(160,124,110,30)+sun(250,46,12),
        'M100 160 q40 -40 60 -60 t60 -40 M140 160 q30 -36 46 -56 t58 -44 M150 140 l4 0 M176 112 l4 0 M206 86 l4 0 '+tree(60,140,30)+tree(84,144,22)+tree(250,120,26), '')
@motif('geocache')
def _():
    return (bl(160,122,100,34),
        ground(150)+'M120 150 v-28 h50 v28 M120 122 l8 -10 h34 l8 10 M138 132 h14 M210 100 a24 24 0 1 0 0.1 0 M210 84 l6 16 l-6 16 l-6 -16z '+pine(60,150,40)+pine(250,150,34),
        acp('M210 84 l6 16 h-12z'))
@motif('animals')
def _():
    return (bl(160,120,104,36),
        ground(150)+'M120 150 v-30 M136 150 v-30 M176 150 v-30 M190 150 v-30 M116 120 q0 -14 16 -16 h46 q14 2 16 16z M194 106 l10 -26 l10 4 M204 80 l-6 -12 M210 82 l8 -10 M200 70 l-8 -6 M212 72 l2 -8 '+tree(250,150,36), '')
@motif('horse')
def _():
    return (bl(160,118,100,40)+sun(250,44,12),
        ground(150)+'M40 116 h240 M40 132 h240 M60 150 v-42 M260 150 v-42 M154 60 q-16 6 -20 28 l-8 30 q-2 10 8 12 l10 2 q10 0 10 -10 l2 -14 q12 -6 16 -20 q2 -16 -12 -24 l-2 -10 l-6 8z M166 70 q8 8 10 22 M150 86 v0.1 M134 124 v0.1 ', '')
@motif('tent')
def _():
    return (bl(160,140,110,24)+sun(236,44),
        'M104 146 L160 70 L216 146Z M160 70 L176 146 M160 70 L144 146 M150 70 l10 -10 l10 10 M40 146 h240 '
        +''.join(spark(x,y) for x,y in [(60,30),(96,52),(130,24),(200,30),(280,60),(40,80)])+'M244 146 l8-6 l8 6 M252 140 c-4-6 0-10 0-14 c4 4 6 9 0 14z '+tree(28,146,26)+tree(52,146,26)+tree(268,146,26), '')
@motif('night')
def _():
    return (bl(160,126,110,30)+'<path class="ac" d="M226 40 a14 14 0 1 0 10 24 a11 11 0 1 1 -10 -24z"/>',
        ground(150)+'M140 150 l14 -30 l14 30 M154 120 l40 -40 M190 76 l12 -4 l4 12 l-12 4z M146 140 h16 '+''.join(spark(x,y) for x,y in [(60,40),(96,60),(124,30),(270,80),(250,30),(84,90),(200,40)]), '')
@motif('cabin')
def _():
    return (bl(160,124,104,36),
        ground(150)+'M112 150 v-46 l48 -34 l48 34 v46 M104 108 l56 -40 l56 40 M146 150 v-26 h20 v26 M178 112 h18 v14 h-18z M128 112 h12 v14 h-12z M190 80 v-16 h10 v24 M196 58 q-4 -8 2 -14 '+tree(60,146,36)+tree(258,146,40),
        '<rect class="ac" x="178" y="112" width="18" height="14"/>')
@motif('farm')
def _():
    return (bl(160,124,110,34)+sun(250,44,12),
        ground(150)+'M100 150 v-50 l30 -24 l30 24 v50 M100 100 h60 M118 150 v-26 h24 v26 M118 124 l24 26 M142 124 l-24 26 M170 150 v-60 a12 12 0 0 1 24 0 v60 M170 106 h24 M60 150 v-14 h30 v14 M220 150 l10 -20 M236 150 l-6 -20 ', '')
@motif('garden')
def _():
    return (bl(160,124,100,36),
        ground(150)+''.join(f'M{x} 150 v-34 M{x} 128 q-10 0 -12 -10 q10 0 12 10 M{x} 116 l-6 -6 l6 -8 l6 8z ' for x in [110,150,190])+'M218 150 v-20 h30 v20 M214 130 h38 M226 130 q7 -16 14 0 ',
        ''.join(f'<circle class="ac" cx="{x}" cy="104" r="5"/>' for x in [110,190]))
@motif('flowers')
def _():
    return (bl(160,118,90,40),
        ground(150)+'M140 150 l8 -30 h24 l8 30z M150 120 l-10 -36 M160 120 v-44 M170 120 l10 -36 M140 84 a7 7 0 1 0 0.1 0 M160 76 a7 7 0 1 0 0.1 0 M180 84 a7 7 0 1 0 0.1 0 M150 104 q-12 -4 -14 -14 M170 104 q12 -4 14 -14 ',
        '<circle class="ac" cx="160" cy="69" r="7"/>')
@motif('apple')
def _():
    return (bl(160,110,96,46),
        ground(150)+'M160 150 v-50 M160 116 l-16 -12 M160 108 l14 -10 M160 98 c-36 0 -46 -30 -20 -42 c6 -20 34 -20 40 -2 c24 0 30 30 10 40 c-6 4 -18 4 -30 4z M210 150 v-14 h26 v14 M206 136 h34 ',
        ''.join(f'<circle class="ac" cx="{x}" cy="{y}" r="5"/>' for x,y in [(140,70),(176,64),(186,86),(152,88)]))
@motif('spa')
def _():
    return (bl(160,126,100,32),
        'M90 120 h140 v14 q0 16 -16 16 h-108 q-16 0 -16 -16z M84 120 h152 '+steam([130,160,190],108)+'M110 132 q10 6 20 0 q10 6 20 0 q10 6 20 0 q10 6 20 0 M250 150 c0-14 10-20 10-34 c0 14 10 20 10 34z ',
        '<circle class="ac" cx="260" cy="134" r="5"/>')
@motif('sauna')
def _():
    return (blr(70,40,180,96,10),
        'M60 150 h200 M70 150 V60 h180 v90 M70 100 h180 M70 124 h180 M100 60 v90 M220 60 v90 M150 150 v-22 h30 v22 M150 128 l30 22 M180 128 l-30 22 '+steam([140,160,180],90),
        '<circle class="ac" cx="165" cy="136" r="7"/>')
@motif('bath')
def _():
    return (bl(160,122,100,34),
        ground(150)+'M90 110 h140 v10 q0 20 -20 20 h-100 q-20 0 -20 -20z M100 140 l-6 10 M220 140 l6 10 M100 110 v-40 a10 10 0 0 1 20 0 M120 72 v6 M150 100 a6 6 0 1 0 0.1 0 M170 94 a8 8 0 1 0 0.1 0 M190 102 a5 5 0 1 0 0.1 0 M240 150 v-20 h10 v20 M245 130 q-3 -6 0 -10 q3 4 0 10 ',
        '<circle class="ac" cx="245" cy="122" r="5"/>')
@motif('massage')
def _():
    return (bl(160,122,96,34),
        ground(150)+'M110 150 q50 -10 100 0 M120 140 q40 -14 80 0 q-40 -8 -80 0 M140 130 a20 8 0 1 0 40 0 a20 8 0 1 0 -40 0 M150 118 a12 6 0 1 0 24 0 a12 6 0 1 0 -24 0 M230 150 v-22 h12 v22 M236 128 q-4 -6 0 -12 q4 6 0 12 M80 150 c0 -14 8 -20 8 -32 c0 12 8 18 8 32 ',
        '<circle class="ac" cx="236" cy="120" r="6"/>')
@motif('snow')
def _():
    return (bl(170,130,110,30)+sun(250,40,12),
        'M20 90 C110 100 200 140 300 150 M150 118 h44 l-4 10 h-36 z M146 134 h56 q6 0 8 -6 M160 118 l4 -10 M182 118 l4 -10 '+tree(50,92,30)+tree(84,98,36)+''.join(spark(x,y) for x,y in [(120,40),(170,30),(230,50),(270,80),(60,40)]), '')
@motif('skate')
def _():
    return (bl(160,128,110,24),
        'M40 140 q120 -12 240 0 M120 108 v-26 h20 l4 18 l30 6 q8 2 8 10 v4 h-62z M116 124 h74 M118 124 v6 M186 124 v6 M200 130 q20 -6 40 0 M60 120 l10 -4 M250 112 l10 4 '+''.join(spark(x,y) for x,y in [(90,40),(220,36),(260,60)]),
        acp('M120 108 h62 v4 h-62z'))
@motif('christmas')
def _():
    return (bl(160,118,90,42),
        ground(150)+'M160 50 l-30 40 h14 l-24 30 h80 l-24 -30 h14z M154 120 v18 h12 v-18 M120 150 h80 M140 80 v0.1 M178 104 v0.1 M150 104 v0.1 ',
        acp('M160 40 l3 7 h7 l-6 4 l2 7 l-6 -4 l-6 4 l2 -7 l-6 -4 h7z'))
@motif('stars')
def _():
    return (bl(160,124,110,30)+'<circle class="ac" cx="230" cy="48" r="13"/>',
        ground(150)+'M60 150 C100 130 140 130 160 150 M160 150 C190 136 230 136 260 150 M120 130 l10 -10 M128 132 a6 3 0 1 0 12 0 '+''.join(spark(x,y) for x,y in [(60,40),(90,70),(130,36),(170,60),(200,30),(270,80),(110,90)])+'M70 50 l40 16 ', '')
@motif('blind')
def _():
    return (bl(160,112,90,42),
        ground(150)+'M140 92 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0 M136 86 h60 v12 h-60z M196 90 l14 -6 M196 94 l14 6 M154 108 q12 8 24 0 M220 150 v-30 M214 120 q6 -14 12 0 M110 150 l10 -40 M106 110 h18 ',
        acp('M136 86 h60 v12 h-60z'))
@motif('fish')
def _():
    return (bl(160,124,104,30),
        'M20 132 h280 M40 146 q20-6 40 0 t40 0 M200 148 q20-6 40 0 t40 0 M90 132 l40 -70 M130 62 q40 10 50 90 M168 150 c10 -10 26 -10 34 0 c-8 10 -24 10 -34 0z M202 150 l10 -8 v16z M60 132 v-30 M66 132 v-22 M250 132 v-26 M256 132 v-18 ',
        acp('M168 150 c10 -10 26 -10 34 0 c-8 10 -24 10 -34 0z'))
@motif('nanoc')
def _():
    return (bl(160,120,96,38),
        ground(150)+'M110 150 v-26 a14 14 0 0 1 14 -14 h72 a14 14 0 0 1 14 14 v26 M110 132 h100 M140 70 c-10 -14 -30 -4 -20 10 l20 18 l20 -18 c10 -14 -10 -24 -20 -10z M200 100 v-24 M196 76 h8 M200 76 q-3 -6 0 -10 ',
        acp('M140 70 c-10 -14 -30 -4 -20 10 l20 18 l20 -18 c10 -14 -10 -24 -20 -10z'))

# které obrázky patří k původním klíčům (vlastní nápady a balíčky je dál používají)
ALIAS = {'homepicnic':'homepicnic','nanoc':'nanoc'}
ORDER = list(M.keys())

def build():
    parts = {}
    for k, f in M.items():
        b, ln, ac = f()
        ln = re.sub(r'M(-?[\d.]+) (-?[\d.]+) a([\d.]+) [\d.]+ 0 1 [01] 0\.1 0', lambda m: circ(float(m[1]),float(m[2]),float(m[3])), ln)
        parts[k] = b + '<g class="ln"><path d="' + ' '.join(ln.split()) + '"/></g>' + ac
    js = ('/* Výpravy Sáry a Fíly – ilustrace ve stylu Linka (generuje build/scenes_gen.py, needitovat ručně) */\n(function(){\n'
          'const SC=' + json.dumps(parts, ensure_ascii=False) + ';\n'
          'const scene=(k,c,flip)=>`<svg class="sc${c?\' c-\'+c:\'\'}" viewBox="0 15 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect class="bg" x="0" y="0" width="320" height="180"/>${flip?\'<g transform="translate(320 0) scale(-1 1)">\':\'<g>\'}${SC[k]||SC.forest}</g></svg>`;\n'
          'const spr=(x,y,h,c)=>{const w=h*.46;return `<path d="M${x} ${y-h}L${x+w*.6} ${y-h*.5}H${x+w*.32}L${x+w} ${y-h*.12}H${x-w}L${x-w*.32} ${y-h*.5}H${x-w*.6}Z" fill="${c}"/><rect x="${x-1.5}" y="${y-h*.14}" width="3" height="${h*.16}" fill="${c}"/>`};\n'
          'window.SCENES={scene,spr,keys:Object.keys(SC)};\n})();\n')
    pathlib.Path(__file__).resolve().parent.parent.joinpath('scenes.js').write_text(js)
    print('scenes.js:', len(parts), 'motivů,', len(js), 'znaků')

if __name__ == '__main__':
    build()
