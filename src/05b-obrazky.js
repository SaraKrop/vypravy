/* ---------- ilustrace nápadů: motiv podle toho, o čem nápad je (aby se obrázky neopakovaly) ---------- */
const MOTIF=[[/lesní koupel/,'forest'],[/lyž|sjezdov|bobov|sáňk|sáně|běžk/,'snow'],[/saun/,'sauna'],[/\bvan[aěuo]|koupel|pěna/,'bath'],[/masá[žz]/,'massage'],[/wellness|lázn|termál|vířivk/,'spa'],
 [/kajak|kanoe|kánoi|splouv|raft/,'kayak'],[/lodičk|loďk|lodí|loď\b|šlapadl|parník|přívoz/,'boat'],[/vodopád/,'waterfall'],[/koupal|koupání|koupat|plav|jezer|zatopen/,'swim'],[/rybník|kachn|labut/,'pond'],[/ryb|výlov|udic/,'fish'],
 [/rozhledn|vyhlídk|výhled/,'lookout'],[/hrad|zřícenin/,'castle'],[/zámek|zámk|zámec/,'chateau'],[/jeskyn|štol|podzem/,'cave'],[/skál|skal/,'rocks'],[/šumav|krkonoš|vrchol|hory\b|horách|hor\b/,'mountains'],
 [/vinic|vinař|vinný sklep/,'vineyard'],[/punč|svařák|svařen/,'punch'],[/\bvín|víno|vínem/,'wine'],[/pivo|piva\b|pivem|pivovar|ležák/,'beer'],[/hospod|koktejl|drink|\bbar\b/,'pub'],[/\bčaj/,'tea'],[/káv|kafe|kavár|espresso|cappu|latté/,'cafe'],
 [/palačink|lívan/,'pancake'],[/pizz/,'pizza'],[/sushi/,'sushi'],[/zmrzl/,'icecream'],[/čokolád|pralin/,'chocolate'],[/dort|zákus|cukrár|dezert|koláč|kolač|buchet|buchty|perník|cukroví|bábovk|vafl/,'cake'],[/pečen|peč\b|pečt|chleb|chléb|kvás/,'bake'],
 [/trh\b|trhy|trhu|farmářsk/,'market'],[/naslepo|slepé|slepá/,'blind'],[/vař|guláš|ohniš|opék|buřt|gril|kotlík|recept/,'cook'],
 [/deskov|kvíz|pexes|\bhry\b|\bhra\b/,'games'],[/puzzle|skládačk/,'puzzle'],[/karet|karty|poker|prší/,'cards'],[/únikov|escape/,'escape'],[/bowling|kuželk/,'bowling'],[/minigolf|golf/,'minigolf'],
 [/kino|film|seriál|promítán/,'movie'],[/divadl|cimrman|představen/,'theatre'],[/koncert|hudb|kytar|písn|vinyl|playlist/,'music'],[/tanc|tanč/,'dance'],[/karaok|zpív/,'karaoke'],[/muze|galeri|výstav/,'museum'],
 [/malov|kresl|obraz|keramik|tvoř/,'paint'],[/fotk|fotit|fotograf|foťák/,'photo'],[/knih|čten|předčít/,'books'],[/dopis|psaní|napište|pohled/,'letter'],[/povídán|otázk|rozhovor|mluvte/,'talk'],
 [/jóg|yog|protaž|meditac/,'yoga'],[/kešk|geocach|poklad/,'geocache'],[/zoo|zvířat|jelen|oboř|alpak|kozy|ovce/,'animals'],[/kůň|koně|koňm|jízdárn/,'horse'],[/statek|farm/,'farm'],
 [/\bkol[oae]\b|cyklo|šlap/,'bike'],[/vlak|nádraž/,'train'],[/autem|\bauto\b|road ?trip/,'car'],
 [/\bstan|kemp|bivak|pod širák/,'tent'],[/hvězd|meteor|obloh/,'stars'],[/chat[auěo]|chalup|srub/,'cabin'],[/sáňk|sáně|bobov/,'snow'],[/brusl/,'skate'],[/vánoc|advent|stromeč/,'christmas'],[/sníh|sněh|zimní/,'snow'],
 [/kytk|květ|kytic/,'flowers'],[/jabl|ovocn|sad\b/,'apple'],[/zahrad|bylink|rostlin/,'garden'],[/podzim|listí/,'autumn'],[/\bles\b|lesem|lesa|lese|houb/,'forest'],
 [/proch|pěšky|túr|stezk|naučn|výšlap/,'walk'],[/město|městem|náměst|uličk/,'town'],[/řek|most|nábřež|otav|vltav|lužnic|malš/,'river'],[/piknik/,'picnic']];
const MOT_C=new Map();
function motifOf(x){if(!x)return 'forest';if(x.own&&x.sc)return x.sc;const k=x.id||x.n;if(MOT_C.has(k))return MOT_C.get(k);
 const nm=(x.n||'').toLowerCase(),t=(nm+' '+(x.d||'')+' '+(x.place||'')+' '+(x.tags||[]).join(' ')).toLowerCase();let m=null;
 /* nejdřív podle názvu, teprve potom podle popisu */
 for(const src of [nm,t]){for(const [re,v] of MOTIF)if(re.test(src)){m=v;break}if(m)break}
 if(!m)m=window.SCENES.keys.includes(x.sc)?x.sc:'forest';MOT_C.set(k,m);return m}
/* zrcadlení podle nápadu, ať dva nápady se stejným motivem nevypadají úplně stejně */
const flipOf=x=>{const s=String((x&&(x.id||x.n))||'');let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))|0;return (h&1)===1};
const sceneOf=x=>scene(motifOf(x),x&&x.c,flipOf(x));
/* výřezy: karta (celý motiv na šířku sloupce) a malý čtverec (střed motivu) */
const sceneCard=x=>sceneOf(x); /* výřez dělá preserveAspectRatio slice: v úzkém sloupci střed motivu, v široké kartě celá scéna */
/* malé náhledy bez papírových stínů – lehčí, rychlejší v dlouhých seznamech */
const sceneSq=x=>sceneOf(x).replace('viewBox="0 15 320 150"','viewBox="96 38 128 118"').replace(/<g class="psh"[^>]*>.*?<\/g>/g,'');
