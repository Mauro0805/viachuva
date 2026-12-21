const $ = s => document.querySelector(s)
const cut = $('#cut'), road = $('#road')
let pt = false, all = false
const t = (en, br) => pt ? br : en
const roadName = r => r.replace(/^SP(?=\d)/,'SP-')
const directions = {LESTE:'East',OESTE:'West',NORTE:'North',SUL:'South',EXTERNO:'Outer'}
const escapeText = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
for (const key of Object.keys(snapshots)) cut.add(new Option('', key))

function render(){
  document.documentElement.lang = t('en','pt-BR')
  $('#lang').textContent = t('PT-BR','EN')
  $('h1').textContent = t('Where did floods close highways most often?', 'Onde os alagamentos mais interditaram rodovias?')
  $('#intro').textContent = t('Recorded closures on São Paulo concession roads. Use these counts to guide investigation, never to predict risk.', 'Interdições registradas nas rodovias concedidas de SP. A frequência orienta a investigação e não mede risco nem prevê alagamentos.')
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
  $('.stats').innerHTML = [[total,t('unique IDs','IDs únicos')],[days,t('distinct days','dias distintos')],[groups.length,t('segments¹','trechos¹')]].map(([n,s])=>'<div><b>'+n+'</b>'+s+'</div>').join('')
  $('h2').textContent = (all?t('All segments','Todos os trechos'):'Top '+Math.min(groups.length,5))+' · '+(roadName(road.value)||'SP')
  $('#hint').textContent = t('Select a row for dates, IDs, km and cities.','Abra uma linha para ver datas, IDs, km e municípios.')
  $('main').innerHTML = (all?groups:groups.slice(0,5)).map((g,i)=>{
    const city = [...new Set(g.records.map(r=>r[3]))].join(' / ')
    return `<details><summary><small>${i+1}</small><div><b>${escapeText(roadName(g.road))} · ${t(directions[g.direction],g.direction)}</b><br>km ${g.km} – &lt;${g.km+5}<small>${escapeText(city)}</small></div>
    <i><span style="width:${100*g.count/groups[0].count}%"></span></i><b>${g.count} ID${g.count===1?'':'s'}</b>${g.days} ${t('day','dia')}${g.days===1?'':'s'}</summary>
    <article>${g.records.map(([d,id,k,c])=>escapeText([d,id,'km '+k,c].join(' · '))).join('<br>')}</article></details>`
  }).join('')
  $('#more').hidden = groups.length<=5
  $('#more').textContent = all?t('Top 5','Top 5'):t('Show all','Ver todos')+' ('+groups.length+')'
  $('#note').textContent = t('¹ Highway, direction and 5 km interval, upper end excluded. Ties use more distinct dates, then road, km and direction. Multiple IDs can refer to the same storm.', '¹ Rodovia, sentido e faixa de 5 km, sem o limite superior. Desempate por mais datas distintas, depois rodovia, km e sentido. Uma chuva pode gerar vários IDs.')
}
$('#lang').onclick = ()=>{pt=!pt;render()}
$('#more').onclick = ()=>{all=!all;render()}
cut.onchange = road.onchange = ()=>{all=false;render()}
render()
