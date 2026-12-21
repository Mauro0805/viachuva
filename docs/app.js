const $ = s => document.querySelector(s)
const cut = $('#cut'), road = $('#road')
let pt = false, all = false
const t = (en, br) => pt ? br : en
const roadName = r => r.replace(/^SP(?=\d)/,'SP-')
const directions = {LESTE:'East',OESTE:'West',NORTE:'North',SUL:'South',EXTERNO:'Outer'}
const cityName = name => name.toLowerCase().replace(/\p{L}+/gu, word =>
  /^(da|das|do|dos|de|e)$/.test(word) ? word : word[0].toUpperCase()+word.slice(1))
const escapeText = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
for (const key of Object.keys(snapshots)) cut.add(new Option('', key))

function render(){
  const expanded = new Set([...document.querySelectorAll('details[open]')].map(d=>d.dataset.key))
  $('#category').textContent = 'ARTESP / 2025–26'
  document.documentElement.lang = t('en','pt-BR')
  $('#lang').textContent = t('PT-BR','EN')
  $('h1').textContent = t('Where did floods close highways most often?', 'Onde os alagamentos mais interditaram rodovias?')
  $('#intro').textContent = t('Recorded closures on concession roads, grouped by direction and 5 km segment. Counts do not measure flood risk.', 'Interdições registradas em rodovias concedidas, por sentido e faixa de 5 km. A frequência não mede o risco de alagamento.')
  $('#period').textContent = t('Start dates','Datas de início')
  $('#route').textContent = t('Highway','Rodovia')
  cut.options[0].text = t('11 Dec 2025 – 10 Dec 2026','11 dez 2025 – 10 dez 2026')
  cut.options[1].text = t('21 Dec 2025 – 20 Dec 2026','21 dez 2025 – 20 dez 2026')
  const data = snapshots[cut.value], previous = road.value
  road.replaceChildren(new Option(t('All highways','Todas'),''))
  const routes = [...new Set(data.map(g=>g.road))].sort()
  for(const r of routes) road.add(new Option(roadName(r),r))
  road.value = routes.includes(previous) ? previous : ''
  const groups = data.filter(g=>!road.value || g.road===road.value)
  const total = groups.reduce((n,g)=>n+g.count,0)
  const days = new Set(groups.flatMap(g=>g.records.map(r=>r[0]))).size
  $('.stats').innerHTML = [[total,t('unique IDs','IDs únicos')],[days,t('distinct days','dias distintos')],[groups.length,t('segments','trechos')]].map(([n,s])=>'<div><b>'+n+'</b>'+s+'</div>').join('')
  $('h2').textContent = (all?t('All segments','Todos os trechos'):t('Top segments','Trechos mais frequentes'))+(road.value?' · '+roadName(road.value):'')
  $('#hint').textContent = t('Expand a row to inspect dates, IDs and exact locations.','Abra uma linha para consultar datas, IDs e locais exatos.')
  $('#columns').innerHTML = ['#',t('Highway','Rodovia'),t('Segment','Trecho'),'IDs',t('Days','Dias')].map(s=>'<span>'+s+'</span>').join('')
  $('#rows').innerHTML = (all?groups:groups.slice(0,5)).map((g,i)=>{
    const city = [...new Set(g.records.map(r=>r[3]))].join(' / ')
    const key = escapeText(g.records[0][1]).replaceAll('"','&quot;')
    const blocks = '<span></span>'.repeat(g.count)+'<span class="empty"></span>'.repeat(groups[0].count-g.count)
    return `<details data-key="${key}" ${expanded.has(key)?'open':''}>
      <summary class="grid">
        <span class="rank">${String(i+1).padStart(2,'0')}</span>
        <span class="place"><b>${escapeText(roadName(g.road))}</b><small>${escapeText(cityName(city))}</small></span>
        <span class="segment">km ${g.km}–${g.km+5}<small>${t(directions[g.direction],g.direction.toLowerCase())}</small></span>
        <span class="frequency"><i aria-hidden="true">${blocks}</i><b>${g.count}<span class="sr"> IDs</span></b></span>
        <span class="days">${g.days}<span class="sr"> ${t('days','dias')}</span></span>
      </summary>
      <article>${g.records.map(([d,id,k,c])=>`<div><time>${d}</time><span>${escapeText(id)}</span><span>km ${escapeText(k+' · '+c)}</span></div>`).join('')}</article>
    </details>`
  }).join('')
  $('#more').hidden = groups.length<=5
  $('#more').setAttribute('aria-expanded',String(all))
  $('#more').textContent = all?'Top 5 ↑':t('Show all','Ver todos')+' ('+groups.length+')'
  $('#note').textContent = t('Each block represents one ID. Several IDs may refer to the same storm. Each interval excludes its upper limit. Ties use more distinct dates, then road, km and direction.', 'Cada bloco representa um ID. Uma chuva pode gerar vários IDs. Cada faixa exclui o limite superior. Desempate por mais datas distintas, depois rodovia, km e sentido.')
}
$('#lang').onclick = ()=>{pt=!pt;render()}
$('#more').onclick = ()=>{
  all=!all
  render()
  const target = document.querySelectorAll('summary')[all ? 5 : 0]
  target.focus({preventScroll:true})
  target.scrollIntoView({block:'center'})
}
cut.onchange = road.onchange = ()=>{all=false;render()}
render()
