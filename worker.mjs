const poster = /^\/[A-Za-z0-9_-]{1,100}\.jpg$/
const json = (body, status=200) => Response.json(body, {
  status, headers: {'Cache-Control':'no-store'}
})

async function search(url, token) {
  const q = (url.searchParams.get('q') || '').trim()
  const page = Number(url.searchParams.get('page') || 1)
  if (!q || q.length > 100 || !Number.isInteger(page) || page < 1 || page > 500)
    return json({}, 400)
  if (!token) return json({error:'missing'}, 503)

  const endpoint = new URL('https://api.themoviedb.org/3/search/movie')
  endpoint.search = new URLSearchParams({query:q, language:'zh-CN', page, include_adult:'false'})
  const headers = {Accept:'application/json'}
  if (/^[a-f0-9]{32}$/i.test(token)) endpoint.searchParams.set('api_key', token)
  else headers.Authorization = 'Bearer ' + token
  const response = await fetch(endpoint, {headers, redirect:'manual'})
  if (!response.ok) return json({error:[401,403].includes(response.status)?'auth':'upstream',status:response.status}, 502)
  const data = await response.json()
  const items = data.results.filter(m=>!m.adult && poster.test(m.poster_path))
    .map(m=>({title:m.title, year:(m.release_date || '').slice(0,4), file:m.poster_path}))
  return json({items, more:page < Math.min(500,data.total_pages)})
}

async function image(file) {
  if (!poster.test(file)) return json({},400)
  const response = await fetch('https://image.tmdb.org/t/p/w500'+file,{redirect:'manual'})
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/jpeg'))
    return json({error:'image',status:response.status},502)
  return new Response(response.body,{headers:{
    'Content-Type':'image/jpeg', 'Cache-Control':'public, max-age=86400',
    'X-Content-Type-Options':'nosniff'
  }})
}

export default {
  async fetch(request,env) {
    const url = new URL(request.url)
    const path = url.pathname
    if (request.method !== 'GET') return json({},405)
    const site = request.headers.get('Sec-Fetch-Site')
    if (site && !['same-origin','none'].includes(site)) return json({},403)
    if (path === '/api/status') return json({configured:Boolean(env.TMDB_READ_TOKEN)})
    const isSearch = path === '/api/search'
    if (!isSearch && !path.startsWith('/api/image/')) return json({},404)
    try {
      const limiter = isSearch ? env.SEARCH_LIMIT : env.IMAGE_LIMIT
      const key = request.headers.get('CF-Connecting-IP') || 'local'
      if (!(await limiter.limit({key})).success) return json({},429)
      return isSearch ? await search(url,env.TMDB_READ_TOKEN) : await image(path.slice(10))
    } catch {
      return json({error:'upstream'},502)
    }
  }
}
