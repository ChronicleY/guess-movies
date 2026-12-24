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
const slots = read('slots',{})
let nickname = read('name','')
let size = read('size',9)===16 ? 16 : 9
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


function home(){
  const art = ids => ids.map(id=>'<img alt="" src="'+poster(movies[id])+'">').join('')
  page(`<div class="intro"><h1>我的电影生涯</h1></div>
  <div class="tickets">
    <button class="ticket" data-view="grid">
      <div class="art"><div class="wall">${art([80,5,27,2,1,9])}</div><i class="star">★</i></div>
      <h2>电影生涯喜好表</h2><p>九宫格或扩展版，生成专属海报墙</p>
      <div class="stub"><span class="barcode"></span>制作喜好表 <b>↗</b></div>
    </button>
    <button class="ticket" data-view="quiz">
      <div class="art"><div class="fan">${art([8,85,4])}</div><i class="star">?</i></div>
      <h2>看海报猜电影</h2><p>从豆瓣 Top 100 开始，挑战你的眼力</p>
      <div class="stub"><span class="barcode"></span>选择挑战 <b>↗</b></div>
    </button>
  </div><footer>本地题库来自 <a href="https://movie.douban.com/top250" target="_blank" rel="noopener">豆瓣电影 Top 250</a> 快照</footer>`)
}
function grid(){
  const active=labels.slice(0,size)
  page(`<div class="row"><h1>电影生涯喜好表</h1><span>${active.filter((_,i)=>slots[i]).length} / ${size}</span></div>
  <div class="switcher"><button data-size="9" aria-pressed="${size===9}">九宫格</button><button data-size="16" aria-pressed="${size===16}">扩展版 · 16 格</button></div>
  <div class="tools"><input maxlength="16" placeholder="你的昵称（选填）" aria-label="昵称" value="${esc(nickname)}">
  <button class="primary" id="export">导出图片</button></div>
  <div class="slots layout-${size}">${active.map((label,i)=>`<button data-slot="${i}"><div>${slots[i]?`<img src="${poster(slots[i])}" alt="${esc(slots[i].title)}">`:'+'}</div>${label}</button>`).join('')}</div>`)
  $('input').oninput = e=>save('name',nickname=e.target.value)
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
  popup(labels[index],`<input type="search" maxlength="100" placeholder="搜索片名、别名或年份" autofocus>
    <div class="row"><label class="upload">＋ 上传其他海报<input type="file" accept="image/jpeg,image/png,image/webp" hidden></label>
    <button id="remove">清空此格</button></div><p id="notice" role="status"></p><div id="list"></div>`)
  $('#remove').onclick=()=>put(null)
  const input=$('input[type=search]'), notice=$('#notice'), list=$('#list')
  let revision=0, pending
  const available=fetch('/api/status').then(r=>r.ok?r.json():null).then(s=>s?.configured).catch(()=>false)
  const key=m=>m.title.trim().toLowerCase()+'|'+m.year
  const seen=new Set()
  const active=id=>id===revision && modal.open && list.isConnected
  function invalidate(){
    clearTimeout(pending)
    revision++
  }
  modal.addEventListener('close',invalidate,{once:true})
  function search(value,composing=false,delay=350){
    invalidate()
    const current=revision, q=value.trim()
    notice.textContent=''
    const matches=movies.filter(m=>(m.alias+m.year).toLowerCase().includes(q.toLowerCase()))
    seen.clear()
    matches.forEach(m=>seen.add(key(m)))
    list.innerHTML=matches.map(m=>`<button><img loading="lazy" alt="" src="${poster(m)}">${esc(m.title)}<small>${m.year}</small></button>`).join('')
    Array.from(list.querySelectorAll('button')).forEach((b,i)=>b.onclick=()=>put(matches[i]))
    list.scrollTop=0
    if(!q || composing) return
    available.then(enabled=>{
      if(!active(current)) return
      if(enabled){
        if(!matches.length) notice.textContent='搜索中…'
        pending=setTimeout(()=>online(q,current,1),delay)
      }else if(!matches.length) notice.textContent='本地片库未找到，可上传海报。'
    })
  }
  search('')
  input.oninput=e=>search(input.value,e.isComposing)
  input.oncompositionend=()=>search(input.value)
  input.onkeydown=e=>{
    if(e.key==='Enter' && !e.isComposing) search(input.value,false,0)
  }
  async function online(q,current,page){
    if(!active(current)) return
    try{
      const res=await fetch('/api/search?q='+encodeURIComponent(q)+'&page='+page)
      const data=await res.json()
      if(!res.ok) throw new Error(data.error)
      if(!active(current)) return
      list.querySelector('.more')?.remove()
      for(const film of data.items){
        if(seen.has(key(film))) continue
        seen.add(key(film))
        const b=document.createElement('button')
        const img=new Image()
        img.loading='lazy'
        img.alt=''
        img.src='/api/image'+film.file
        const year=document.createElement('small')
        year.textContent=film.year
        b.append(img,film.title,year)
        b.onclick=()=>selectImage(img.src,film.title)
        list.append(b)
      }
      notice.textContent=seen.size || data.more?'':'未找到相关电影，可上传海报。'
      if(data.more){
        const more=document.createElement('button')
        more.className='more'
        more.textContent='加载更多'
        more.onclick=()=>{more.disabled=true;online(q,current,page+1)}
        list.append(more)
      }
    }catch(e){
      if(!active(current)) return
      const more=list.querySelector('.more')
      if(more) more.disabled=false
      notice.textContent=e.message==='auth'?'请检查 TMDB 凭据。':'在线搜索暂时不可用，可继续使用本地片库。'
    }
  }
  $('input[type=file]').onchange=async e=>{
    const file=e.target.files[0]
    if(!file) return
    const url=URL.createObjectURL(file)
    try{await selectImage(url,file.name)}
    finally{URL.revokeObjectURL(url)}
  }
  async function selectImage(url,title){
    invalidate()
    const current=revision
    try{
      const img=await loadImage(url)
      const c=document.createElement('canvas')
      c.width=400;c.height=600
      fit(c.getContext('2d'),img,0,0,400,600)
      if(modal.open && list.isConnected && current===revision) put({title,src:c.toDataURL('image/webp',.82)})
    }catch{alert('图片无法读取，请换一张。')}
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
  const active=labels.slice(0,size), cols=Math.sqrt(size)
  if(!active.some((_,i)=>slots[i])) return alert('先选择一部电影吧。')
  const c=document.createElement('canvas')
  c.width=104+334*cols;c.height=268+508*cols
  const ctx=c.getContext('2d')
  ctx.fillStyle='#15192a';ctx.fillRect(0,0,c.width,c.height)
  ctx.textAlign='center'
  function line(t,x,y,size,color='#fff8e8',width=1300){
    ctx.fillStyle=color;ctx.font='bold '+size+'px "Microsoft YaHei", sans-serif'
    ctx.fillText(t,x,y,width)
  }
  line((nickname?nickname+' 的':'我的')+'电影生涯喜好表',c.width/2,116,66,'#ffcf54',c.width-90)
  try{
    await Promise.all(active.map(async(label,i)=>{
      const x=60+i%cols*334,y=188+Math.floor(i/cols)*508,m=slots[i]
      ctx.fillStyle='#242a40';ctx.fillRect(x,y,316,436)
      line(label,x+158,y+486,33)
      if(m) fit(ctx,await loadImage(poster(m)),x,y,316,436)
    }))
    line('MovieLife  /  我的电影生涯',c.width/2,c.height-32,24,'#adb3c9')
    savePicture(c,'保存喜好表','电影生涯喜好表')
  }catch{alert('部分海报缺失，请运行 prepare.py 后重试。')}
}
function savePicture(canvas,title,name){
  canvas.toBlob(blob=>{
    if(!blob) return alert('导出失败，请重试。')
    const url=URL.createObjectURL(blob)
    popup(title,`<a class="primary" download="${name}.png" href="${url}">下载 PNG</a><p>也可以长按下方图片保存</p><img class="preview" src="${url}" alt="${name}预览">`)
    modal.addEventListener('close',()=>setTimeout(()=>URL.revokeObjectURL(url),30000),{once:true})
  })
}
