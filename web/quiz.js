const banks={
  '豆瓣 Top 100':movies,
  '华语电影':movies.filter(m=>/中国/.test(m.region)),
  '欧美电影':movies.filter(m=>/美国|英国|法国|德国|意大利|西班牙/.test(m.region)),
  '日韩电影':movies.filter(m=>/日本|韩国/.test(m.region))
}
for(const genre of ['科幻','动画','悬疑','爱情','喜剧','犯罪','奇幻','剧情']){
  const list=movies.filter(m=>m.genres.includes(genre))
  if(list.length>=4) banks[genre]=list
}
let bank='豆瓣 Top 100', fast=false
function shuffle(pool){
  const a=[...pool]
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
function setup(){
  const n=banks[bank].length
  page(`<div class="small"><h1>看海报猜电影</h1><p>看完整海报，点击片名或按数字键 1–4 作答。</p>
  <h3>选择题库</h3><div class="banks">${Object.entries(banks).map(([name,pool])=>`<button aria-pressed="${bank===name}" data-bank="${name}">${name} <small>${pool.length}</small></button>`).join('')}</div>
  <h3>挑战模式</h3><div class="modes"><button aria-pressed="${!fast}" data-mode="classic">经典模式<small>每题 10 秒，共 ${Math.min(20,n)} 题</small></button>
  <button aria-pressed="${fast}" data-mode="fast">极速模式<small>60 秒内尽量多答对</small></button></div>
  <button class="primary wide" id="start">开始挑战</button></div>`)
  $('#start').onclick=start
}
async function start(){
  const button=$('#start')
  loading=true
  button.disabled=true
  button.textContent='准备海报中…'
  const pool=banks[bank]
  const deck=shuffle(pool).slice(0,fast?pool.length:20)
  try{
    await Promise.all(deck.map(m=>loadImage(poster(m))))
  }catch{
    if(button.isConnected){
      loading=false
      button.disabled=false
      button.textContent='重新加载'
      alert('未能加载海报，请先运行 prepare.py。')
    }
    return
  }
  if(!button.isConnected) return
  loading=false
  page(`<div class="play"><div class="row"><strong id="counter"></strong><span id="points"></span><b id="time"></b></div>
    <progress></progress><img id="question" alt="待猜电影海报"><div id="choices"></div><div id="feedback" aria-live="polite"></div></div>`)
  round={pool,deck,index:0,right:0,miss:[],end:performance.now()+60000}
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
  $('#question').src=poster(r.current)
  $('#counter').textContent=fast?bank:'第 '+r.index+' / '+r.deck.length+' 题'
  $('#points').textContent='答对 '+r.right+' 题'
  $('#feedback').textContent=''
  $('#choices').innerHTML=options.map((m,i)=>`<button><small>${i+1}</small>${m.title}</button>`).join('')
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
  $('progress').value=left/(fast?60000:10000)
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
  const ok=pick===r.current
  if(ok) r.right++
  else r.miss.push(r.current)
  for(const b of $('#choices').children){
    b.disabled=true
    if(b.dataset.id===r.current.id) b.className='correct'
    else if(b.dataset.id===pick?.id) b.className='wrong'
  }
  $('#feedback').textContent=ok?'答对了！':(pick?'正确答案':'时间到')+' · '+r.current.title
  advance=setTimeout(question,fast?320:ok?480:1100)
}
document.addEventListener('keydown',e=>{
  if(round && !round.lock && !e.repeat && /^[1-4]$/.test(e.key)) $('#choices').children[Number(e.key)-1].click()
})
function finish(){
  const {right,miss}=round,total=right+miss.length
  if(!total){
    page('<div class="small"><h1>时间到</h1><p>本局没有作答，未记录成绩。</p><button class="primary" data-view="quiz">再试一次</button></div>')
    return
  }
  const score={right,total,bank,mode:fast?'极速模式':'经典模式',date:new Date().toLocaleString('zh-CN')}
  scores.unshift(score)
  scores.length=Math.min(scores.length,30)
  save('scores',scores)
  selected=0
  page(`<div class="small"><h1>答对 ${right} 题</h1><p>${summary(score)}</p>
    <div class="modes"><button data-view="quiz">再来一局</button><button class="primary" data-view="grid">附到喜好表</button></div>
    ${miss.length?'<h3>错题回顾</h3><div id="list">'+miss.map(m=>'<div><img alt="" src="'+poster(m)+'">'+m.title+'</div>').join('')+'</div>':''}</div>`)
}
$('#close').onclick=()=>modal.close()
main.addEventListener('click',event=>{
  const button=event.target.closest('button')
  if(!button) return
  const data=button.dataset
  if(data.view==='grid') grid()
  if(data.view==='quiz') setup()
  if(data.score!==undefined){selected=Number(data.score);grid()}
  if(data.slot!==undefined) choose(Number(data.slot))
  if(data.bank){bank=data.bank;setup()}
  if(data.mode){fast=data.mode==='fast';setup()}
})
home()
