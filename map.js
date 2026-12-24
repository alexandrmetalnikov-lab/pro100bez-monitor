// Simplified geographic silhouettes for the overview. Coordinates are schematic.
const outlines=[
'-168 66 -166 69 -157 71 -145 70 -138 69 -132 70 -129 71 -122 69 -115 69 -113 68 -108 68 -107 66 -104 67 -97 69 -95 67 -90 69 -88 67 -86 69 -82 67 -87 63 -94 61 -94 57 -89 56 -85 55 -82 55 -80 51 -78 53 -79 56 -76 59 -78 62 -74 63 -70 60 -66 58 -64 60 -60 55 -56 53 -56 51 -61 50 -64 50 -69 47 -64 48 -65 46 -60 46 -65 43 -67 45 -70 44 -70 42 -74 40 -75 36 -78 33 -81 31 -80 26 -81 25 -84 29 -89 30 -92 29 -96 28 -98 24 -97 21 -94 18 -91 19 -90 21 -87 21 -88 17 -84 16 -83 11 -80 9 -78 9 -76 8 -77 6 -81 8 -84 9 -86 12 -92 14 -96 16 -99 16 -104 19 -106 23 -111 27 -114 31 -112 26 -109 22 -112 24 -115 28 -117 33 -122 37 -124 41 -124 46 -125 49 -129 52 -130 55 -134 57 -139 60 -146 61 -150 59 -153 60 -160 56 -167 54 -161 59 -165 60 -166 63 -161 65',
'-132 71 -124 74 -119 76 -114 74 -117 71','-117 70 -110 73 -115 75 -108 75 -104 73 -101 71 -108 69','-100 71 -96 75 -91 75 -93 71','-106 76 -101 79 -93 80 -89 77 -97 76','-89 76 -83 81 -76 83 -63 82 -69 78 -77 76','-91 74 -85 75 -77 74 -81 72 -89 72','-80 72 -74 73 -68 71 -63 70 -62 67 -65 66 -63 63 -67 62 -70 65 -74 65 -79 69 -84 70','-58 51 -55 51 -52 47 -56 47 -59 49','-54 60 -48 60 -43 64 -40 65 -37 68 -29 70 -22 71 -23 74 -15 76 -20 79 -12 81 -22 83 -44 84 -59 82 -66 79 -73 77 -64 75 -58 73 -54 69 -51 67','-24 65 -21 67 -15 66 -13 64 -20 63','-85 22 -80 23 -74 20 -78 20 -81 22','-74 19 -71 20 -68 18 -73 18',
'-77 8 -75 11 -72 12 -70 11 -67 11 -61 10 -59 8 -57 6 -51 4 -50 1 -47 0 -45 -2 -40 -3 -35 -6 -35 -10 -38 -13 -39 -17 -41 -22 -44 -23 -47 -24 -48 -28 -52 -32 -55 -35 -58 -35 -57 -38 -62 -40 -65 -41 -65 -45 -67 -47 -69 -50 -67 -53 -64 -55 -70 -55 -75 -52 -74 -48 -75 -45 -73 -40 -72 -34 -71 -30 -70 -24 -70 -19 -75 -15 -77 -12 -80 -6 -81 -3 -79 2 -77 4',
'-17 15 -16 21 -13 26 -10 29 -9 32 -6 36 -3 35 3 37 10 37 11 33 16 31 20 32 22 33 26 31 32 31 33 27 36 23 38 18 42 13 44 11 51 12 50 8 47 4 42 -1 39 -5 40 -11 40 -15 35 -19 35 -23 33 -26 30 -30 27 -33 20 -35 17 -34 15 -28 13 -23 12 -17 13 -12 13 -9 12 -6 10 -3 9 2 9 4 6 4 4 6 1 6 -6 5 -10 6 -13 9 -16 12','49 -12 51 -16 48 -23 45 -26 43 -23 44 -17',
'-9 37 -9 43 -3 44 -1 44 -1 47 -5 48 -2 49 1 50 5 52 8 54 9 57 11 57 11 54 14 54 14 56 10 57 5 58 5 62 12 65 15 68 23 71 30 71 40 68 41 66 34 66 37 63 42 66 47 68 53 68 58 70 65 69 67 72 72 73 72 69 76 67 74 72 82 73 87 75 99 77 106 77 111 74 120 73 129 73 129 71 135 72 141 72 146 71 153 72 160 70 167 69 171 70 180 68 180 64 175 64 178 61 171 60 163 57 162 55 157 51 156 56 160 60 154 60 149 59 144 59 137 55 141 53 140 48 137 44 132 42 130 43 128 40 129 36 127 34 124 37 125 40 121 41 119 39 122 37 120 35 121 31 120 27 117 24 110 21 108 22 106 20 109 15 109 11 106 9 104 11 100 14 100 8 104 2 102 2 98 7 98 14 95 16 92 21 89 21 87 22 84 19 80 16 80 10 77 8 74 14 72 20 69 22 66 25 61 25 57 26 54 27 51 29 49 30 49 26 51 24 55 24 57 26 60 22 58 18 53 16 48 14 44 13 41 17 38 21 35 27 33 29 34 33 36 36 33 36 30 37 27 36 26 40 30 41 36 42 40 41 41 43 36 45 34 44 32 46 29 45 28 42 25 41 23 38 23 36 20 38 19 41 16 43 14 45 12 45 14 42 18 40 16 38 13 41 10 44 8 44 4 43 2 42 0 39 -4 36',
'-6 50 -2 51 -5 53 -3 55 -6 57 -4 59 -2 58 0 54 2 52 1 51','-11 52 -10 54 -7 55 -6 53 -7 51','8 41 9 43 10 40 9 38 8 39','12 38 15 38 15 37 14 36','12 77 16 80 25 79 21 77','52 71 56 75 66 77 62 74 57 73 55 70','95 78 100 81 107 79 102 78','137 74 143 76 149 75 145 73','142 54 144 52 143 46 141 48','141 46 145 44 144 42 141 42','141 41 142 39 140 36 136 34 132 33 130 32 130 34 136 36 139 39','120 22 121 25 122 24 121 22','80 10 82 7 81 6 80 7','120 18 123 17 124 14 122 13 121 15','122 12 125 11 126 7 124 6 122 9','95 6 100 4 103 1 106 -5 103 -5 99 0','105 -6 110 -6 115 -8 113 -9 108 -8','109 1 114 4 118 7 119 4 117 0 116 -4 112 -3','119 -5 120 1 125 2 122 -1 124 -4 121 -3','131 -1 135 -3 141 -2 148 -6 151 -10 146 -8 142 -9 138 -6 134 -5',
'113 -22 116 -20 121 -18 124 -14 128 -15 130 -12 136 -12 135 -15 139 -17 142 -11 144 -14 146 -19 150 -22 153 -27 153 -30 150 -35 147 -38 143 -39 140 -36 137 -35 137 -32 134 -34 132 -32 127 -32 123 -34 117 -35 115 -32 114 -27','144 -41 148 -41 147 -44 145 -43','173 -34 176 -37 178 -38 176 -41 174 -41 175 -38','173 -41 174 -42 171 -44 167 -46 166 -45 170 -43'
].map(p=>{let a=p.split(' ').map(Number),b=[];for(let i=0;i<a.length;i+=2)b.push([a[i],a[i+1]]);return b})
const waters=['13 55 17 56 19 58 18 60 21 64 24 66 24 62 22 60 28 60 24 58 22 56 19 54','1 52 6 54 8 57 5 59 1 57','47 47 50 47 53 44 53 40 54 37 50 37 49 41','-92 48 -89 49 -85 48 -83 46 -83 42 -86 42 -87 46','-84 45 -77 44 -79 42 -83 42'].map(p=>{let a=p.split(' ').map(Number),b=[];for(let i=0;i<a.length;i+=2)b.push([a[i],a[i+1]]);return b})
const pos={'Россия':[90,60],'США':[-99,38],'Канада':[-114,58],'Великобритания':[-3,54],'Венесуэла':[-66,7],'Франция':[2,46],'Южная Корея':[127,36],'Япония':[140,39],'Индия':[78,21],'Румыния':[25,45],'Нидерланды':[5,52],'Бельгия':[4,50],'Дания':[10,56],'Молдова':[29,47],'Словения':[15,46],'Испания':[-4,39],'Австралия':[134,-25],'Норвегия':[10,63],'Германия':[11,51],'Китай':[103,36],'Италия':[13,42],'Филиппины':[122,12],'Сенегал':[-15,14],'Швейцария':[8,47],'Беларусь':[28,54],'Казахстан':[67,48],'Израиль':[35,31],'Ирландия':[-9,53],'Польша':[20,52],'Финляндия':[26,64],'Новая Зеландия':[171,-42],'ОАЭ':[54,24],'Ливия':[17,27],'Мексика':[-103,23]}

function project(lon,lat){return [480+(lon-6)*2.65*(1-.23*(lat/90)**2), (84-lat)*2.87]}
let worldDots
function paint(el){
const canvas=el.querySelector('canvas'),ctx=canvas.getContext('2d')
if(!worldDots){
const shape=new Path2D()
for(const pts of outlines){pts.forEach(([x,y],i)=>shape[i?'lineTo':'moveTo'](...project(x,y)));shape.closePath()}
const lakes=new Path2D()
for(const pts of waters){pts.forEach(([x,y],i)=>lakes[i?'lineTo':'moveTo'](...project(x,y)));lakes.closePath()}
worldDots=[]
for(let y=2;y<406;y+=5)for(let x=2;x<960;x+=5){
if(ctx.isPointInPath(shape,x,y)&&!ctx.isPointInPath(lakes,x,y))worldDots.push([x,y])}
}
const dark=document.documentElement.dataset.theme!=='light'
canvas.width=2880;canvas.height=1224;ctx.scale(3,3)
ctx.strokeStyle=dark?'rgba(75,126,161,.12)':'rgba(80,125,155,.13)';ctx.lineWidth=.85
for(let i=-180;i<=180;i+=30){ctx.beginPath();for(let j=-54;j<=80;j+=2)ctx.lineTo(...project(i,j));ctx.stroke()}
for(let j=-45;j<=75;j+=30){ctx.beginPath();ctx.moveTo(...project(-180,j));ctx.lineTo(...project(180,j));ctx.stroke()}
ctx.fillStyle=dark?'#3b5871':'#9ab7c9';ctx.beginPath()
for(let [x,y] of worldDots){ctx.moveTo(x+1.83,y);ctx.arc(x,y,1.83,0,Math.PI*2)}ctx.fill()
}
let mapState={k:1,x:0,y:0}
function setupMap(data){
const host=document.getElementById('viewport'),world=host.querySelector('.world')
paint(world)
let st=mapState,drag,changed=false
function bounds(){let lim=(st.k-1)/2;st.x=Math.max(-lim,Math.min(lim,st.x));st.y=Math.max(-lim,Math.min(lim,st.y))}
function update(){
bounds()
world.style.transform='translate('+st.x*100+'%,'+st.y*100+'%) scale('+st.k+')'
host.querySelectorAll('.dot').forEach(x=>x.remove())
let groups=[]
for(let name of Object.keys(pos)){
let n=data.filter(d=>d.geo.includes(name)).length;if(!n)continue
let [x,y]=project(...pos[name]);x=(x/960-.5)*st.k+.5+st.x;y=(y/408-.5)*st.k+.5+st.y
let size=n>=20?34:n>=8?26:n>=3?17:11
let g=groups.find(a=>Math.hypot((a.x-x)*host.clientWidth,(a.y-y)*host.clientHeight)<(a.size+size)*.51+3)
if(g){g.names.push(name);g.n=data.filter(d=>d.geo.some(c=>g.names.includes(c))).length;g.size=Math.max(g.size,22)}
else groups.push({x,y,n,names:[name],size})
}
for(let {x,y,n,names,size} of groups){
if(x<0||y<0||x>1||y>1)continue
let dot=document.createElement('button');dot.className='dot'+(size>=22?' major':'')+(names.length>1?' multi':'')
dot.style.cssText='left:'+x*100+'%;top:'+y*100+'%;width:'+size+'px;height:'+size+'px;'
dot.dataset.tip=names.join(', ')+' · '+n;dot.setAttribute('aria-label',dot.dataset.tip)
if(size>=22)dot.textContent=n
dot.onclick=()=>{if(!changed){if(names.length===1)openCountry(names[0]);else groupCountries(names,data)}}
host.append(dot)}
document.getElementById('zoomIn').disabled=st.k>=5;document.getElementById('zoomOut').disabled=st.k<=1
host.style.cursor=st.k>1?'grab':'default'
}
function zoom(k){let prev=st.k;st.k=k;st.x*=k/prev;st.y*=k/prev;update()}
document.getElementById('zoomIn').onclick=()=>zoom(Math.min(5,st.k+1))
document.getElementById('zoomOut').onclick=()=>zoom(Math.max(1,st.k-1))
document.getElementById('zoomReset').onclick=()=>zoom(1)
host.onpointerdown=e=>{changed=false;if(st.k<=1||e.target.closest('button'))return;host.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,st.x,st.y]}
host.onpointermove=e=>{if(!drag)return;changed=true;st.x=drag[2]+(e.clientX-drag[0])/host.clientWidth;st.y=drag[3]+(e.clientY-drag[1])/host.clientHeight;update()}
host.onpointercancel=host.onpointerup=()=>drag=null
update();return update
}
