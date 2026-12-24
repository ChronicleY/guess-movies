const $ = selector => document.querySelector(selector)
const main = $('main'), modal = $('dialog'), panel = $('section')
const poster = m => /^data:image\/(webp|png|jpeg);base64,[a-zA-Z0-9+/=]+$/.test(m.src)
  ? m.src : 'posters/' + Number(m.id) + '.jpg'
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const labels = '入坑之作 生涯最佳 百看不厌 最想重看 最佳剧情 最佳摄影 最佳配乐 最佳结局 最大惊喜 最被低估 最为高估 最大遗憾 哭得最惨 笑得最欢 最受震撼 私心推荐'.split(' ')
const read = (key, fallback) => {
  try {return JSON.parse(localStorage.getItem('pk.'+key)) ?? fallback}
  catch {return fallback}
}
function save(key,value){
  try {localStorage.setItem('pk.'+key,JSON.stringify(value))}
  catch {alert('浏览器存储空间不足或不可用，本次更改仅在当前页面有效。')}
}
const slots = read('slots',{}), scores = read('scores',[])
let nickname = read('name',''), selected = -1
let round, timer, advance, loading = false
function page(html){
  clearInterval(timer)
  clearTimeout(advance)
  round = null
  modal.close()
  main.innerHTML = html
  window.scrollTo(0,0)
}
function popup(title,html){
  $('dialog h2').textContent = title
  panel.innerHTML = html
  modal.showModal()
}
function navigate(view){
  if ((round || loading) && !confirm('离开后本局成绩不会保存，确定离开吗？')) return
  loading = false
  view()
}
$('#home').onclick = ()=>navigate(home)
$('#grid').onclick = ()=>navigate(grid)
$('#quiz').onclick = ()=>navigate(setup)
$('#records').onclick = ()=>navigate(records)

function home(){
  const art = ids => ids.map(id=>'<img alt="" src="'+poster(movies[id])+'">').join('')
  page(`<div class="intro"><h1>电影游乐场</h1><p>晒晒你的电影品味，或是来一场限时挑战。</p></div>
  <div class="tickets">
    <button class="ticket" data-view="grid">
      <div class="art"><div class="wall">${art([80,5,27,2,1,9])}</div><i class="star">★</i></div>
      <h2>电影生涯喜好表</h2><p>挑选 16 部电影，生成专属海报墙</p>
      <div class="stub"><span class="barcode"></span>制作喜好表 <b>↗</b></div>
    </button>
    <button class="ticket" data-view="quiz">
      <div class="art"><div class="fan">${art([8,85,4])}</div><i class="star">?</i></div>
      <h2>看海报猜电影</h2><p>从豆瓣 Top 100 开始，挑战你的眼力</p>
      <div class="stub"><span class="barcode"></span>选择挑战 <b>↗</b></div>
    </button>
  </div><footer>片单来自 <a href="https://movie.douban.com/top250" target="_blank" rel="noopener">豆瓣电影 Top 250</a> 前 100 名快照　·　数据仅保存在本机</footer>`)
}
const summary = s => s.bank+' · '+s.mode+'　'+s.right+'/'+s.total+'　正确率 '+Math.round(100*s.right/s.total)+'%'
function records(){
  page(`<div class="small"><h1>我的成绩</h1>${scores.map((s,i)=>`<button class="record" data-score="${i}"><small>${esc(s.date)} · 添加到喜好表 ↗</small>${esc(summary(s))}</button>`).join('') || '<p>还没有成绩，去猜一次电影吧。</p>'}<button class="primary" data-view="quiz">去挑战</button></div>`)
}
function grid(){
  page(`<div class="row"><h1>电影生涯喜好表</h1><span>${Object.keys(slots).length} / 16</span></div>
  <div class="tools"><input maxlength="16" placeholder="你的昵称（选填）" aria-label="昵称" value="${esc(nickname)}">
  <select aria-label="附上成绩"><option value="-1">不附答题成绩</option>${scores.map((s,i)=>`<option value="${i}" ${selected===i?'selected':''}>${esc(summary(s))}</option>`).join('')}</select>
  <button class="primary" id="export">导出图片</button></div>
  <div class="slots">${labels.map((label,i)=>`<button data-slot="${i}"><div>${slots[i]?`<img src="${poster(slots[i])}" alt="${esc(slots[i].title)}">`:'+'}</div>${label}</button>`).join('')}</div>`)
  $('input').oninput = e=>save('name',nickname=e.target.value)
  $('select').onchange = e=>selected=Number(e.target.value)
  $('#export').onclick = exportGrid
}
function choose(index){
  const y = window.scrollY
  function put(m){
    if(m) slots[index]=m
    else delete slots[index]
    save('slots',slots)
    grid()
    window.scrollTo(0,y)
  }
  popup(labels[index],`<input type="search" placeholder="搜索 Top 100 片名、别名或年份" autofocus>
    <div class="row"><label class="upload">＋ 上传其他海报<input type="file" accept="image/jpeg,image/png,image/webp" hidden></label>
    <button id="remove">清空此格</button></div><div id="list"></div>`)
  $('#remove').onclick=()=>put(null)
  function search(q){
    const matches=movies.filter(m=>(m.alias+m.year).toLowerCase().includes(q.trim().toLowerCase()))
    $('#list').innerHTML=matches.map(m=>`<button><img loading="lazy" alt="" src="${poster(m)}">${m.title}<small>${m.year}</small></button>`).join('') || '<p>片库中未找到，可上传本地海报。</p>'
    Array.from($('#list').children).forEach((b,i)=>b.onclick=()=>put(matches[i]))
    $('#list').scrollTop=0
  }
  search('')
  $('input[type=search]').oninput=e=>search(e.target.value)
  $('input[type=file]').onchange=async e=>{
    const file=e.target.files[0]
    if(!file) return
    const url=URL.createObjectURL(file)
    try{
      const img=await loadImage(url)
      const c=document.createElement('canvas')
      c.width=400;c.height=600
      fit(c.getContext('2d'),img,0,0,400,600)
      if(modal.open && e.target.isConnected) put({title:file.name,src:c.toDataURL('image/webp',.82)})
    }catch{alert('图片无法读取，请换一张。')}
    finally{URL.revokeObjectURL(url)}
  }
}
function loadImage(src){
  const img=new Image()
  img.src=src
  return img.decode().then(()=>img)
}
function fit(ctx,img,x,y,w,h){
  const scale=Math.min(w/img.width,h/img.height)
  const width=scale*img.width,height=scale*img.height
  ctx.drawImage(img,x+(w-width)/2,y+(h-height)/2,width,height)
}
async function exportGrid(){
  if(!Object.keys(slots).length) return alert('先选择一部电影吧。')
  const c=document.createElement('canvas'),score=scores[selected]
  c.width=1440;c.height=score?2420:2300
  const ctx=c.getContext('2d')
  ctx.fillStyle='#15192a';ctx.fillRect(0,0,c.width,c.height)
  ctx.textAlign='center'
  function line(t,x,y,size,color='#fff8e8',width=1300){
    ctx.fillStyle=color;ctx.font='bold '+size+'px "Microsoft YaHei", sans-serif'
    ctx.fillText(t,x,y,width)
  }
  line((nickname?nickname+' 的':'我的')+'电影生涯喜好表',720,116,66,'#ffcf54')
  try{
    await Promise.all(labels.map(async(label,i)=>{
      const x=60+i%4*334,y=188+Math.floor(i/4)*508,m=slots[i]
      ctx.fillStyle='#242a40';ctx.fillRect(x,y,316,436)
      line(label,x+158,y+486,33)
      if(m) fit(ctx,await loadImage(poster(m)),x,y,316,436)
    }))
    if(score) line(summary(score),720,2320,46,'#ffcf54')
    line('片刻  /  电影游乐场',720,c.height-32,24,'#adb3c9')
    c.toBlob(blob=>{
      if(!blob) return alert('导出失败，请重试。')
      const url=URL.createObjectURL(blob)
      popup('保存喜好表',`<a class="primary" download="电影生涯喜好表.png" href="${url}">下载 PNG</a><p>也可以长按下方图片保存</p><img class="preview" src="${url}" alt="喜好表预览">`)
      modal.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(url),30000),{once:true})
    })
  }catch{alert('部分海报缺失，请运行 prepare.py 后重试。')}
}
