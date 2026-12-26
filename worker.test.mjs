import test from 'node:test'
import assert from 'node:assert/strict'
import worker from './worker.mjs'

const limit = {limit:async()=>({success:true})}
const env = {SEARCH_LIMIT:limit, IMAGE_LIMIT:limit, TMDB_READ_TOKEN:'test-only'}
const get = (path, options=env) => worker.fetch(new Request('https://example.test'+path),options)

test('search keeps credentials server-side and filters unsafe poster paths',async t=>{
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    assert.equal(url.origin,'https://api.themoviedb.org')
    assert.equal(url.searchParams.get('query'),'沙丘')
    assert.equal(options.headers.Authorization,'Bearer test-only')
    const movie = {title:'沙丘',poster_path:'/film.jpg',release_date:'2021-09-15'}
    return Response.json({total_pages:2,results:[movie,{...movie,adult:true},{...movie,poster_path:'/../secret.jpg'}]})
  })
  const response=await get('/api/search?q=沙丘')
  assert.deepEqual(await response.json(),{items:[{file:'/film.jpg',title:'沙丘',year:'2021'}],more:true})
})

test('only a fixed TMDB image origin is reachable',async t=>{
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    assert.equal(url,'https://image.tmdb.org/t/p/w500/film.jpg')
    assert.equal(options.headers,undefined)
    return new Response('jpeg',{headers:{'content-type':'image/jpeg'}})
  })
  assert.equal((await get('/api/image/film.jpg')).status,200)
  assert.equal((await get('/api/image/https://example.test/x.jpg')).status,400)
})

test('search and image requests stop at upstream redirects',async t=>{
  t.mock.method(globalThis,'fetch',async (_,options)=>{
    assert.equal(options.redirect,'manual')
    return Response.redirect('https://example.test/other',302)
  })
  for(const path of ['/api/search?q=test','/api/image/film.jpg']){
    const response=await get(path)
    assert.equal(response.status,502)
    assert.equal((await response.json()).status,302)
    assert.equal(response.headers.get('location'),null)
  }
})

test('missing credentials, rate limits and invalid requests fail closed',async()=>{
  assert.deepEqual(await (await get('/api/status',{})).json(),{configured:false})
  assert.equal((await get('/api/search?q=test',{SEARCH_LIMIT:limit})).status,503)
  assert.equal((await get('/api/search?q=test',{SEARCH_LIMIT:{limit:async()=>({success:false})}})).status,429)
  assert.equal((await get('/api/search?q=test&page=-1')).status,400)
  assert.equal((await get('/.tmdb-token')).status,404)
  const cross=new Request('https://example.test/api/search?q=test',{headers:{'Sec-Fetch-Site':'cross-site'}})
  assert.equal((await worker.fetch(cross,env)).status,403)
})
