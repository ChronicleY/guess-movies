const banks={
  '豆瓣 Top 100':movies.slice(0,100),
  '豆瓣 Top 250':movies.slice(0,250),
  '华语电影':movies.filter(m=>/中国/.test(m.region)),
  '欧美电影':movies.filter(m=>/美国|英国|法国|德国|意大利|西班牙/.test(m.region)),
  '日韩电影':movies.filter(m=>/日本|韩国/.test(m.region))
}
const covers={
  '豆瓣 Top 100':'肖申克的救赎','豆瓣 Top 250':'楚门的世界',
  '华语电影':'霸王别姬','欧美电影':'阿甘正传','日韩电影':'情书',
  '科幻':'星际穿越','动画':'千与千寻','爱情':'泰坦尼克号','悬疑':'盗梦空间',
  '喜剧':'三傻大闹宝莱坞','犯罪':'教父','奇幻':'哈利·波特与魔法石',
  '剧情':'美丽人生','动作':'蝙蝠侠：黑暗骑士','冒险':'飞屋环游记',
  '音乐':'海上钢琴师','战争':'拯救大兵瑞恩'
}
for(const name of Object.keys(covers)){
  if(!banks[name]) banks[name]=movies.filter(m=>m.genres.includes(name))
}
const chosen=new Set()
let fast=false, challenge=false
const foreign=new Set()
const quizPoster=m=>foreign.has(m.id)?'posters/foreign/'+m.id+'.jpg':poster(m)
async function localPosters(){
  try{
    const res=await fetch('/api/foreign')
    if(!res.ok) return
    foreign.clear()
    for(const id of await res.json()) foreign.add(id)
  }catch{ /* Local originals also work on a plain static server. */ }
}
const speedSeconds=30
const movieName=m=>m.title==='一一'?'一一（Yi Yi）':m.title
function combined(){
  return [...new Set([...chosen].flatMap(name=>banks[name]))]
}
function setup(){
  page(`<div class="picker"><h1>看海报猜电影</h1>
    <div class="banks">${Object.entries(banks).map(([name,pool])=>{
      const cover=pool.find(m=>m.title===covers[name]) || pool[0]
      return `<button data-bank="${name}" aria-pressed="${chosen.has(name)}">
        <img src="${poster(cover)}" alt="${cover.title}">
        <span>${name}</span></button>`
    }).join('')}</div>
    <div class="dock"><div><strong id="count"></strong><button id="clear">清空</button></div>
      <button class="primary" id="next">选择模式</button></div></div>`)
  $('#clear').onclick=()=>{
    chosen.clear()
    document.querySelectorAll('[data-bank]').forEach(b=>b.setAttribute('aria-pressed','false'))
    refreshCount()
  }
  $('#next').onclick=chooseMode
  refreshCount()
}
function toggleBank(button){
  const name=button.dataset.bank
  if(chosen.has(name)) chosen.delete(name)
  else chosen.add(name)
  button.setAttribute('aria-pressed',chosen.has(name))
  refreshCount()
}
function refreshCount(){
  $('#count').textContent=chosen.size?'已选 '+chosen.size+' 个题库':'请选择题库'
  $('#clear').hidden=!chosen.size
  $('#next').disabled=!chosen.size
}
function chooseMode(){
  const n=combined().length
  popup('选择模式',`
    <div class="modes"><button aria-pressed="${!fast&&!challenge}" data-mode="classic">经典模式<small>每题 10 秒，共 ${Math.min(20,n)} 题</small></button>
    <button aria-pressed="${fast}" data-mode="fast">极速模式<small>${speedSeconds} 秒内尽量多答对</small></button>
    <button aria-pressed="${challenge}" data-mode="challenge">挑战模式<small>50% 模糊 · 每题 10 秒</small></button></div>
    <button class="primary wide" id="start">开始挑战</button>`)
  panel.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{
    if(loading) return
    fast=b.dataset.mode==='fast'
    challenge=b.dataset.mode==='challenge'
    panel.querySelectorAll('[data-mode]').forEach(option=>option.setAttribute('aria-pressed',option===b))
  })
  $('#start').onclick=start
}
modal.addEventListener('close',()=>{
  if(!modal.open && $('#start')){
    loading=false
    panel.replaceChildren()
  }
})

function shuffle(pool){
  const a=[...pool]
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
async function start(){
  const button=$('#start')
  loading=true
  button.disabled=true
  button.textContent='准备海报中…'
  const pool=combined()
  const deck=shuffle(pool).slice(0,fast?pool.length:20)
  try{
    await localPosters()
    // Limit simultaneous image decodes on phones when all 250 films are selected.
    for(let i=0;i<deck.length;i+=8){
      if(!button.isConnected || !modal.open) return
      await Promise.all(deck.slice(i,i+8).map(async m=>{
        try{await loadImage(quizPoster(m))}
        catch(e){
          if(!foreign.delete(m.id)) throw e
          await loadImage(poster(m))
        }
      }))
    }
  }catch{
    if(button.isConnected){
      loading=false
      button.disabled=false
      button.textContent='重新加载'
      alert('未能加载海报，请先运行 prepare.py。')
    }
    return
  }
  if(!button.isConnected || !modal.open) return
  loading=false
  modal.close()
  page(`<div class="play"><div class="row"><strong id="counter"></strong><span id="points"></span><b id="time"></b></div>
    <progress></progress><img id="question" alt="待猜电影海报"><div id="choices"></div><div id="feedback" aria-live="polite"></div></div>`)
  round={pool,deck,index:0,right:0,miss:[],featured:[],end:performance.now()+speedSeconds*1000}
  question()
  timer=setInterval(tick,50)
}
function question(){
  const r=round
  if(fast && performance.now()>=r.end) return finish()
  if(r.index===r.deck.length){
    if(!fast) return finish()
    const last=r.current
    r.deck=shuffle(r.pool)
    if(r.deck[0]===last) r.deck.push(r.deck.shift())
    r.index=0
  }
  r.current=r.deck[r.index++]
  r.lock=false
  const options=shuffle([r.current,...shuffle(r.pool.filter(m=>m!==r.current)).slice(0,3)])
  $('#question').classList.toggle('blurred',challenge)
  $('#question').src=quizPoster(r.current)
  $('#counter').textContent=fast?'极速模式':(challenge?'挑战 ':'第 ')+r.index+' / '+r.deck.length+' 题'
  $('#points').textContent='答对 '+r.right+' 题'
  $('#feedback').textContent=''
  $('#choices').innerHTML=options.map((m,i)=>`<button><small>${i+1}</small>${esc(movieName(m))}</button>`).join('')
  Array.from($('#choices').children).forEach((button,i)=>{
    button.onclick=()=>answer(options[i])
    button.dataset.id=options[i].id
  })
  if(!fast) r.end=performance.now()+10000
  tick()
}
function tick(){
  if(!round || round.lock) return
  const left=Math.max(0,round.end-performance.now())
  $('progress').value=left/(fast?speedSeconds*1000:10000)
  $('#time').textContent=(left/1000).toFixed(1)+' s'
  if(!left) fast?finish():answer(null)
}
function answer(pick){
  const r=round
  if(!r || r.lock) return
  if(performance.now()>=r.end){
    if(fast) return finish()
    pick=null
  }
  r.lock=true
  $('#question').classList.remove('blurred')
  if(r.featured.length<5) r.featured.push(r.current)
  const ok=pick===r.current
  if(ok) r.right++
  else r.miss.push(r.current)
  for(const b of $('#choices').children){
    b.disabled=true
    if(b.dataset.id===r.current.id) b.className='correct'
    else if(b.dataset.id===pick?.id) b.className='wrong'
  }
  $('#feedback').textContent=ok?'答对了！':(pick?'正确答案':'时间到')+' · '+movieName(r.current)
  advance=setTimeout(question,fast?320:ok?480:1100)
}
document.addEventListener('keydown',e=>{
  if(round && !round.lock && !e.repeat && /^[1-4]$/.test(e.key)) $('#choices').children[Number(e.key)-1].click()
})
function finish(){
  const {right,miss,featured,deck}=round,total=right+miss.length
  const accuracy=total?Math.round(100*right/total)+'%':'未作答'
  const mode=fast?`极速模式 · ${speedSeconds} 秒`:challenge?'挑战模式 · 50% 模糊':'经典模式 · 每题 10 秒'
  const films=[...new Set([...featured,...deck])].slice(0,5)
  const bank=[...chosen].map(name=>name.replace('豆瓣 Top ','豆瓣前'))
  page(`<div class="small"><h1>答对 ${right} 题</h1><p>${mode} · 共 ${total} 题 · ${total?'正确率 ':''}${accuracy}</p>
    <button class="primary wide" id="share">分享我的成绩</button>
    <div class="modes"><button data-view="quiz">重选题库</button><button class="primary" data-replay>再来一局</button></div>
    ${miss.length?'<h3>错题回顾</h3><div id="list">'+miss.map(m=>'<div><img alt="" src="'+quizPoster(m)+'">'+esc(movieName(m))+'</div>').join('')+'</div>':''}</div>`)
  $('#share').onclick=()=>scoreCard({films,right,total,accuracy,mode,bank})
}
async function scoreCard({films,right,total,accuracy,mode,bank}){
  const trigger=$('#share')
  trigger.disabled=true
  const card=document.createElement('canvas')
  card.width=1080
  card.height=1350
  const ctx=card.getContext('2d')
  const ink='#15192a', gold='#ffcf54', paper='#fff8e8'
  function rect(x,y,w,h,color){
    ctx.fillStyle=color
    ctx.fillRect(x,y,w,h)
  }
  function text(value,x,y,size,color=ink,width=870){
    ctx.textAlign='center'
    ctx.font='bold '+size+'px "Microsoft YaHei", sans-serif'
    ctx.fillStyle=color
    ctx.fillText(value,x,y,width)
  }
  try{
    const images=await Promise.all(films.map(m=>loadImage(quizPoster(m))))
    if(!trigger.isConnected) return
    rect(0,0,1080,1350,ink)
    text('MovieLife',540,103,66,gold)
    rect(60,157,960,1118,paper)
    rect(60,157,960,158,gold)
    text('看海报猜电影',540,260,70)
    rect(60,315,960,307,ink)
    for(let i=0;i<30;i++){
      for(const y of [326,599]) rect(67+32*i,y,18,12,paper)
    }
    images.forEach((img,i)=>fit(ctx,img,63+i*192,348,186,241))
    text(mode,540,690,40)
    text('答对 '+right+' 题',540,867,138)
    text(total?'共 '+total+' 题   /   正确率 '+accuracy:accuracy,540,958,48)
    for(let i=0;i<32;i++) rect(60+i*30,1024,16,3,ink)
    for(const x of [60,1020]){
      ctx.beginPath()
      ctx.arc(x,1025,34,0,Math.PI*2)
      ctx.fillStyle=ink
      ctx.fill()
    }
    const rows=[]
    const size=bank.length>8?30:36
    ctx.font='bold '+size+'px "Microsoft YaHei", sans-serif'
    for(const name of bank){
      const next=rows.at(-1)+'  |  '+name
      if(!rows.length || ctx.measureText(next).width>860) rows.push(name)
      else rows[rows.length-1]=next
    }
    rows.forEach((row,i)=>text(row,540,1112+(i-(rows.length-1)/2)*39,size))
    text('你也来试试？',540,1231,60)
    popup('分享我的成绩',`<div class="row lookup"><input id="signature" maxlength="16" placeholder="昵称（选填）" aria-label="成绩卡昵称"><a class="primary" download="MovieLife-成绩卡.png">下载 PNG</a></div>
      <img class="preview" alt="成绩卡预览"><p>也可以长按图片保存</p>`)
    const input=$('#signature'), preview=$('dialog .preview'), link=$('dialog a')
    function render(){
      rect(60,622,960,134,paper)
      const name=input.value.trim()
      text(mode,540,name?676:710,40)
      if(name) text(name,540,738,43,'#924429')
      link.href=preview.src=card.toDataURL('image/png')
    }
    input.oninput=render
    render()
  }catch{alert('成绩卡生成失败，请检查海报后重试。')}
  finally{trigger.disabled=false}
}
$('#close').onclick=()=>modal.close()
main.addEventListener('click',event=>{
  const button=event.target.closest('button')
  if(!button) return
  const data=button.dataset
  if(data.view==='grid') grid()
  if(data.view==='quiz') setup()
  if(data.size){size=Number(data.size);save('size',size);grid()}
  if(data.replay!==undefined){setup();chooseMode()}
  if(data.bank) toggleBank(button)
  if(data.slot!==undefined) choose(Number(data.slot))
})
home()
