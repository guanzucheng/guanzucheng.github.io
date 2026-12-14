/* 原料清单：82 项（食材 68 · 包装 10 · 其它 4）；单位以总部预警线表为准（斤/包/箱/桶/捆/件/个/套） */
const MATERIALS = [
  {n:'胡辣汤料',unit:'斤',cat:'食材原料',stock:null},
  {n:'干面筋',unit:'包',cat:'食材原料',stock:null},
  {n:'木耳',unit:'包',cat:'食材原料',stock:null},
  {n:'虫草花',unit:'箱',cat:'食材原料',stock:null},
  {n:'白胡椒粉',unit:'斤',cat:'食材原料',stock:null},
  {n:'料油',unit:'桶',cat:'食材原料',stock:null},
  {n:'去皮鲜山药',unit:'斤',cat:'食材原料',stock:null},
  {n:'牛肉',unit:'斤',cat:'食材原料',stock:null},
  {n:'小麦淀粉',unit:'斤',cat:'食材原料',stock:null},
  {n:'玉米淀粉',unit:'斤',cat:'食材原料',stock:null},
  {n:'鸡精',unit:'箱',cat:'食材原料',stock:null},
  {n:'基豆',unit:'斤',cat:'食材原料',stock:null},
  {n:'花江豆',unit:'斤',cat:'食材原料',stock:null},
  {n:'赤小豆',unit:'斤',cat:'食材原料',stock:null},
  {n:'云豆',unit:'斤',cat:'食材原料',stock:null},
  {n:'高粱米',unit:'斤',cat:'食材原料',stock:null},
  {n:'麦仁',unit:'斤',cat:'食材原料',stock:null},
  {n:'大枣（无核）',unit:'斤',cat:'食材原料',stock:null},
  {n:'江米',unit:'斤',cat:'食材原料',stock:null},
  {n:'莲子',unit:'斤',cat:'食材原料',stock:null},
  {n:'花生',unit:'斤',cat:'食材原料',stock:null},
  {n:'红曲米',unit:'斤',cat:'食材原料',stock:null},
  {n:'小米',unit:'斤',cat:'食材原料',stock:null},
  {n:'南瓜',unit:'斤',cat:'食材原料',stock:null},
  {n:'黄豆',unit:'斤',cat:'食材原料',stock:null},
  {n:'消泡剂',unit:'斤',cat:'食材原料',stock:null},
  {n:'豆腐王',unit:'斤',cat:'食材原料',stock:null},
  {n:'青菜',unit:'斤',cat:'食材原料',stock:null},
  {n:'自己炸豆腐皮',unit:'斤',cat:'食材原料',stock:null},
  {n:'熟白芝麻',unit:'斤',cat:'食材原料',stock:null},
  {n:'豆沫料',unit:'斤',cat:'食材原料',stock:null},
  {n:'豆沫专用粉条',unit:'斤',cat:'食材原料',stock:null},
  {n:'小米面',unit:'斤',cat:'食材原料',stock:null},
  {n:'干粉条',unit:'包',cat:'食材原料',stock:null},
  {n:'辣椒面',unit:'斤',cat:'食材原料',stock:null},
  {n:'肉包子料',unit:'斤',cat:'食材原料',stock:null},
  {n:'素包子料',unit:'斤',cat:'食材原料',stock:null},
  {n:'肉盒料',unit:'斤',cat:'食材原料',stock:null},
  {n:'雪菜',unit:'斤',cat:'食材原料',stock:null},
  {n:'大蒜',unit:'斤',cat:'食材原料',stock:null},
  {n:'牛肉馅',unit:'斤',cat:'食材原料',stock:null},
  {n:'牛油',unit:'斤',cat:'食材原料',stock:null},
  {n:'羊油',unit:'斤',cat:'食材原料',stock:null},
  {n:'葱',unit:'斤',cat:'食材原料',stock:null},
  {n:'姜',unit:'斤',cat:'食材原料',stock:null},
  {n:'老抽',unit:'斤',cat:'食材原料',stock:null},
  {n:'鸡蛋',unit:'斤',cat:'食材原料',stock:null},
  {n:'碱面',unit:'斤',cat:'食材原料',stock:null},
  {n:'胡萝卜',unit:'斤',cat:'食材原料',stock:null},
  {n:'豆腐',unit:'斤',cat:'食材原料',stock:null},
  {n:'茄子',unit:'斤',cat:'食材原料',stock:null},
  {n:'香菇',unit:'斤',cat:'食材原料',stock:null},
  {n:'青辣椒',unit:'斤',cat:'食材原料',stock:null},
  {n:'包子面',unit:'斤',cat:'食材原料',stock:null},
  {n:'包子专用粉条',unit:'斤',cat:'食材原料',stock:null},
  {n:'麻辣鲜',unit:'斤',cat:'食材原料',stock:null},
  {n:'油条面',unit:'斤',cat:'食材原料',stock:null},
  {n:'小香葱',unit:'斤',cat:'食材原料',stock:null},
  {n:'糯米粉',unit:'斤',cat:'食材原料',stock:null},
  {n:'白糖',unit:'斤',cat:'食材原料',stock:null},
  {n:'味精',unit:'斤',cat:'食材原料',stock:null},
  {n:'酵母',unit:'箱',cat:'食材原料',stock:null},
  {n:'泡打粉',unit:'箱',cat:'食材原料',stock:null},
  {n:'大豆混合油',unit:'斤',cat:'食材原料',stock:null},
  {n:'菜籽油',unit:'斤',cat:'食材原料',stock:null},
  {n:'纯正香油',unit:'斤',cat:'食材原料',stock:null},
  {n:'盐',unit:'斤',cat:'食材原料',stock:null},
  {n:'骨汤包',unit:'件',cat:'食材原料',stock:null},
  {n:'胡辣汤碗',unit:'个',cat:'包装物料',stock:null},
  {n:'胡辣汤勺',unit:'个',cat:'包装物料',stock:null},
  {n:'胡辣汤打包碗',unit:'箱',cat:'包装物料',stock:null},
  {n:'胡辣汤打包盖',unit:'箱',cat:'包装物料',stock:null},
  {n:'外卖纸杯',unit:'箱',cat:'包装物料',stock:null},
  {n:'托盘',unit:'个',cat:'包装物料',stock:null},
  {n:'一次性垫筐纸',unit:'包',cat:'包装物料',stock:null},
  {n:'大打包袋',unit:'捆',cat:'包装物料',stock:null},
  {n:'小打包袋',unit:'捆',cat:'包装物料',stock:null},
  {n:'肉盒纸袋',unit:'捆',cat:'包装物料',stock:null},
  {n:'围裙',unit:'个',cat:'其它',stock:null},
  {n:'冬季工装',unit:'套',cat:'其它',stock:null},
  {n:'帽子',unit:'个',cat:'其它',stock:null},
  {n:'夏季工装',unit:'套',cat:'其它',stock:null},
];

/* 参考单价（元/对应单位），门店可改；未列项为未定价，门店自己填 */
const REF_PRICES={
  '胡辣汤料':43,'干面筋':3,'木耳':32,'虫草花':28,'料油':15,'去皮鲜山药':6.8,
  '小麦淀粉':1.9,'基豆':6,'花江豆':6.4,'赤小豆':4,'云豆':7,'高粱米':2.12,'麦仁':1.74,
  '大枣（无核）':8,'江米':3.4,'莲子':28,'花生':5.2,'红曲米':7,'小米':3.8,'南瓜':1.5,
  '青菜':2,'熟白芝麻':10,'豆沫料':35,'豆沫专用粉条':3.3,'小米面':3,'干粉条':3.3,
  '肉包子料':35,'素包子料':35,'牛肉馅':30,'牛油':6,'葱':2,'姜':5,'鸡蛋':3.5,'碱面':1.8,'胡萝卜':1.5,
  '豆腐':2.2,'茄子':3.5,'香菇':6,'青辣椒':5,'包子专用粉条':3.3,'小香葱':5,'糯米粉':2.64,
  '白糖':3.48,'味精':4.1,'纯正香油':18
};
function defaultPrice(n){return (REF_PRICES[n]==null?null:REF_PRICES[n]);}

/* 总部预置预警线（账面 ≤ 该值即提醒补货）；门店本机改过的预警线优先保留。单位须与账面单位一致 */
const LOW_PRESET={
  '胡辣汤料':100,'肉包子料':30,'素包子料':30,'肉盒料':20,'豆沫料':20,'骨汤包':3,
  '料油':3,'干面筋':3,'虫草花':1,'木耳':1,'鸡精':3,'酵母':3,'泡打粉':3,'干粉条':3,'牛肉':20,
  '大打包袋':200,'小打包袋':200,'肉盒纸袋':50,'一次性垫筐纸':80,'胡辣汤打包碗':20,'胡辣汤打包盖':20,
  '外卖纸杯':10,'胡辣汤碗':300,'胡辣汤勺':500,'围裙':20,'冬季工装':10,'夏季工装':10
};
function defaultLow(n){return LOW_PRESET[n]==null?null:LOW_PRESET[n];}

/* 预设成本卡数据见 cards-a.js / cards-b.js，全局变量 PRESET_COST_CARDS */

/* 成本卡旧结构迁移：旧卡 bowls/amount → 新结构 batches/unitCost/rows[].pu/qt/amt */
function normalizeCostCard(c){
  if(!c||typeof c!=='object')return c;
  if(!c.id)c.id='c'+Math.random().toString(36).slice(2,8);
  if(c.unitCost==null){
    const bowls=Number(c.bowls)>0?Number(c.bowls):40;
    c.unit='碗';c.basis='一桶汤 '+bowls+' 碗';c.batches=bowls;
    c.rows=(c.rows||[]).map(function(r){
      const amt=(r.amount!=null)?r.amount:((r.price!=null&&r.qty!=null)?Math.round(r.price*r.qty*1000)/1000:0);
      return {name:r.name,price:r.price,pu:'元/斤',qty:r.qty,qt:(r.qty!=null?r.qty+' 斤':''),amt:amt};
    });
    const total=c.rows.reduce(function(a,r){return a+(r.amt||0);},0);
    c.unitCost=Math.round(total/bowls*1000)/1000;
  }
  c.edited=!!c.edited;
  c.rows=c.rows||[];
  if(c.sale==null)c.sale=null;
  return c;
}

/* 预置成本卡同步：门店未手动改价(edited=false)的卡跟随总部最新配方；改过单价的保留本机；补齐缺失的预置卡 */
function syncPresetCards(o){
  const pres=PRESET_COST_CARDS||[];
  const byId={}; o.costCards.forEach(c=>{if(c&&c.id)byId[c.id]=c;});
  pres.forEach(p=>{
    const m=byId[p.id];
    if(!m){o.costCards.push(JSON.parse(JSON.stringify(p)));}
    else if(!m.edited){byId[p.id]=JSON.parse(JSON.stringify(p));}
  });
  o.costCards=o.costCards.map(c=>byId[c.id]||c);
}

/* 通用占位人员：模板不带任何真实门店人名与历史考勤，各店自行改名、填工资和考勤；占位行可增删 */
const PRESET_STAFF_COUNT=13;
function presetStaff(){
  return Array.from({length:PRESET_STAFF_COUNT},(_,i)=>({
    id:'e'+(i+1), name:'员工'+(i+1), role:'售卖', type:'full', status:'on',
    base:0, hourly:null, attBonus:null, phone:'', start:'', attend:{}, monthAtt:{}
  }));
}

function normalizeStaff(e){
  if(!e||typeof e!=='object')return e;
  if(!e.id)e.id='e'+Math.random().toString(36).slice(2,8);
  e.name=e.name||'';
  const ROLE_MAP={'厨师':'烧汤师傅','帮工':'售卖员','杂工':'收碗','临时工':'售卖员'};
  e.role=ROLE_MAP[e.role]||e.role||'售卖员';
  const ROLE_SKILL={'烧汤师傅':'烧汤','面点师傅':'面点','油炸师傅':'油炸','售卖员':'售卖'};
  if(ROLE_SKILL[e.role])e.role=ROLE_SKILL[e.role];
  e.type=(e.type==='temp'?'temp':'full');
  e.phone=e.phone||'';
  e.start=e.start||'';
  e.leaveDate=e.leaveDate||null;
  e.skills=Array.isArray(e.skills)?e.skills.filter(s=>typeof s==='string'):[];
  e.status=(e.status==='off'?'off':'on');
  e.base=(e.base==null?null:Number(e.base));
  e.hourly=(e.hourly==null?null:Number(e.hourly));
  e.attBonus=(e.attBonus==null?null:Number(e.attBonus));
  e.comm=(e.comm==null?0:Number(e.comm));
  e.attend=(e.attend&&typeof e.attend==='object')?e.attend:{};
  e.monthAtt=(e.monthAtt&&typeof e.monthAtt==='object')?e.monthAtt:{};
  return e;
}

function mergeMaterials(arr){
  const old={}; (arr||[]).forEach(m=>{if(m&&m.n)old[m.n]=m;});
  return MATERIALS.map(m=>{
    const o=old[m.n];
    const out=Object.assign({},m,{price:defaultPrice(m.n),low:defaultLow(m.n)});
    if(!o) return out;
    if(o.stock!=null) out.stock=o.stock;
    if(o.price!=null) out.price=o.price;
    if(o.low!=null) out.low=o.low;
    return out;
  });
}

const KEY='ysh_local_v2';
function pad2(n){n=String(n);return n.length<2?'0'+n:n;}
function todayStr(){const d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());}
function todayStrOf(d){return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());}
function weekOf(d){const w=['周日','周一','周二','周三','周四','周五','周六'];return w[d.getDay()];}
function weekLabel(dateStr){const d=new Date(dateStr+'T00:00:00');if(isNaN(d.getTime()))return '—';return weekOf(d);}
function seed(){
  return {shopName:'我的门店', records:[], materials:MATERIALS.map(m=>Object.assign({},m,{price:defaultPrice(m.n),low:defaultLow(m.n)})), custom:[], checks:[], logs:[], cost:{rent:null,water:null,labor:null,laborMode:'auto',laborManual:null,logistics:null,other:null,margin:null}, costByMonth:{}, costMode:'auto', ackLow:{}, staff:presetStaff(), staffCfg:{poolRate:20}, costCards:JSON.parse(JSON.stringify(PRESET_COST_CARDS)), mig:'u5'};
}
let S=load();
function saveRaw(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
function load(){try{const raw=localStorage.getItem(KEY);if(raw){const o=JSON.parse(raw);o.custom=o.custom||[];o.records=o.records||[];o.checks=o.checks||[];o.logs=o.logs||[];o.ackLow=o.ackLow||{};o.staff=(Array.isArray(o.staff)?o.staff:[]).map(normalizeStaff);
  o.costCards=Array.isArray(o.costCards)&&o.costCards.length?o.costCards.map(normalizeCostCard):JSON.parse(JSON.stringify(PRESET_COST_CARDS));
  syncPresetCards(o);
  o.cost=o.cost||{rent:null,water:null,labor:null,logistics:null,other:null,margin:null};
  if(o.cost.laborMode!=='manual')o.cost.laborMode='auto';
  o.cost.margin=(o.cost.margin==null?null:o.cost.margin);
  /* 运营成本改为按月存（月度动态开支）：旧版只有一份 S.cost，迁到当月 */
  if(!o.costMode)o.costMode=(o.cost&&o.cost.laborMode==='manual')?'manual':'auto';
  if(!o.costByMonth||typeof o.costByMonth!=='object'||Array.isArray(o.costByMonth)){
    const d0=new Date(), k0=d0.getFullYear()+'-'+pad2(d0.getMonth()+1);
    o.costByMonth={};
    const c0=o.cost||{};
    const anyV=(Number(c0.rent)||0)+(Number(c0.water)||0)+(Number(c0.logistics)||0)+(Number(c0.other)||0)+(Number(c0.laborManual)||0);
    if(anyV>0){
      o.costByMonth[k0]={rent:c0.rent||null,water:c0.water||null,laborManual:(o.costMode==='manual'?(c0.laborManual||c0.labor||null):null),logistics:c0.logistics||null,other:c0.other||null};
    }
  }
  o.staffCfg=o.staffCfg||{}; if(o.staffCfg.poolRate==null)o.staffCfg.poolRate=20;
  if(o.cost.property!=null){o.cost.rent=(o.cost.rent||0)+o.cost.property;delete o.cost.property;}
  const oldUnit={};(o.materials||[]).forEach(m=>{if(m&&m.n)oldUnit[m.n]=m.unit;});
  o.materials=mergeMaterials(o.materials);
  /* 物料单位有过调整：只把单位发生变化的项清回未建账，单位没变的库存与单价照旧保留 */
  if(o.mig!=='u4'){o.materials.forEach(m=>{if(oldUnit[m.n]&&oldUnit[m.n]!==m.unit){m.stock=null;m.price=defaultPrice(m.n);}});o.mig='u4';saveRaw(o);}
  /* u5：人员字段兼容；已在用的账本保留本机名单，不自动塞人 */
  if(o.mig!=='u5'){
    o.mig='u5';saveRaw(o);
  }
  return o;}}catch(e){}return seed();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){toast('存不下，可能浏览器空间满了');}}

const $=id=>document.getElementById(id);
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),1800);}
function money(n){return String(Math.round(n*100)/100);}
let curView='daily';

/* ============ 操作日志 ============ */
function dateOf(ts){const d=new Date(ts);return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());}
function hhmm(ts){const d=new Date(ts);const h=pad2(d.getHours());const m=pad2(d.getMinutes());return h+':'+m;}
function logAdd(type,label,detail){
  S.logs.push({at:Date.now(),type,label,detail:detail||''});
  if(S.logs.length>800)S.logs=S.logs.slice(-800);
}

/* ============ 物料与金额 ============ */
function itemList(){
  const out=[];
  S.materials.forEach((m,i)=>out.push({key:'M'+i,m}));
  S.custom.forEach((c,i)=>out.push({key:'C'+i,m:c}));
  return out;
}
function findItem(key){return key[0]==='M'?S.materials[Number(key.slice(1))]:S.custom[Number(key.slice(1))];}
function amtOf(m){return (m.price!=null&&m.stock!=null)?Math.round(m.stock*m.price*100)/100:null;}
function stockTotal(){
  let sum=0, filled=0;
  itemList().forEach(({m})=>{const a=amtOf(m); if(a!=null){sum+=a;filled++;}});
  return {sum:Math.round(sum*100)/100, filled};
}
/* 预警红线：已建账且填了预警线，账面 ≤ 预警线即偏低；已确认补货的项暂不提醒 */
function isLow(m){return m.stock!=null&&m.low!=null&&!isNaN(Number(m.low))&&m.stock<=Number(m.low);}
function remindLow(key,m){return isLow(m)&&!S.ackLow[key];}
function lowCount(){return itemList().filter(({key,m})=>remindLow(key,m)).length;}

/* 页面上的项数文案跟着清单走，增删物料后不会对不上 */
function syncCopy(){
  const c={}; MATERIALS.forEach(m=>c[m.cat]=(c[m.cat]||0)+1);
  const t=c['食材原料']||0, p=c['包装物料']||0, ot=c['其它']||0, n=MATERIALS.length;
  const note=document.querySelector('#view-stock .note');
  if(note)note.textContent='首次是“未建账”，入库后开始算；已预置总部核算参考单价，入库就自动算出库存金额，门店可以自己改，改过的只存本机。';
  const sel=$('ckCat');
  if(sel&&sel.options.length>=5){
    sel.options[0].text='食材原料（'+t+' 项）';
    sel.options[1].text='包装物料（'+p+' 项）';
    sel.options[2].text='其它（'+ot+' 项）';
    sel.options[4].text='全部（'+n+' 项 + 自购）';
  }
}

/* ============ 日报 ============ */
function dailyWeek(dateStr){const d=new Date(dateStr+'T00:00:00');return isNaN(d.getTime())?'—':weekOf(d);}
function loadDailyForm(){
  const date=$('fDate').value||todayStr();
  $('fWeek').value=dailyWeek(date);
  const rec=S.records.find(r=>r.date===date);
  $('fRev').value=rec?rec.revenue:'';
  $('fWeather').value=rec&&rec.weather!=null?rec.weather:'';
  renderDyn(date);
}
function renderDaily(){
  if(!$('fDate').value)$('fDate').value=todayStr();
  $('fDate').max=todayStr();
  loadDailyForm();
  renderRecent();
}
function renderRecent(){
  const rows=S.records.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,7);
  const box=$('recentList');
  if(!rows.length){box.innerHTML='<div class="mini">还没有记录，今天填第一条</div>';return;}
  box.innerHTML=rows.map(r=>{
    const ds=r.dyn?dynSum(r.dyn):null;
    const parts=[];
    if(r.weather)parts.push('天气 '+r.weather);
    if(ds&&ds.rate!=null)parts.push('动态毛利率 '+ds.rate+'%');
    return `<div class="item"><div><div class="nm">${r.date} ${weekLabel(r.date)}</div><div class="sub">${parts.length?parts.join(' · '):'—'}</div></div><div class="val">${money(r.revenue)} 元</div></div>`;
  }).join('');
}
/* ============ 动态数据：每天各产品卖出份数 ============ */
/* 可录动态的产品：成本卡里已填售价、有单份成本的产品 */
function dynCards(){
  return (S.costCards||[]).filter(function(c){
    const s=cardStats(c);
    return s.sale!=null&&s.unit!=null;
  });
}
/* 兼容三种存法：数字（早期只记售卖量，按做多少卖多少算）、{make,sell}、空 */
function dynQtyOf(v){
  if(v==null)return {make:0,sell:0};
  if(typeof v==='number'){const q=Math.max(Number(v)||0,0);return {make:q,sell:q};}
  const mk=Math.max(Number(v.make)||0,0), sl=Math.max(Number(v.sell)||0,0);
  return {make:Math.max(mk,sl),sell:sl};
}
/* 汇总：收入按售卖量、成本按制作量（没卖完的算损耗），差额就是当天真实毛利 */
function dynSum(map){
  let sale=0,cost=0,qty=0,makeQty=0,leftQty=0,leftCost=0,pcs=0;
  dynCards().forEach(function(c){
    const o=dynQtyOf(map&&map[c.id]);
    if(!(o.make>0||o.sell>0))return;
    const s=cardStats(c);
    const left=Math.max(o.make-o.sell,0);
    sale+=s.sale*o.sell; cost+=s.unit*o.make;
    qty+=o.sell; makeQty+=o.make; leftQty+=left; leftCost+=s.unit*left; pcs++;
  });
  const gross=sale-cost;
  return {sale:Math.round(sale*100)/100,cost:Math.round(cost*100)/100,gross:Math.round(gross*100)/100,
    qty:qty,makeQty:makeQty,leftQty:leftQty,leftCost:Math.round(leftCost*100)/100,pcs:pcs,
    rate:sale>0?Math.round(gross/sale*1000)/10:null};
}
function dynMapFromForm(){
  const out={};
  document.querySelectorAll('#dynList .dyn-row').forEach(function(row){
    const id=row.dataset.card; if(!id)return;
    const mk=row.querySelector('.dynMake'), sl=row.querySelector('.dynSell');
    const m=Number(mk&&mk.value)||0, s=Number(sl&&sl.value)||0;
    if(m>0||s>0)out[id]={make:Math.max(m,s),sell:s};
  });
  return out;
}
/* 某月已保存的运营开支（按月份取，没填的月份就是 0） */
function costOfMonth(month){
  const k=month||costMonth||curMonthStr();
  const map=S.costByMonth||{};
  return map[k]||{};
}
/* 某月动态开支合计：房租＋水电＋人工＋物流＋其它；日报、CSV、保本点都调这个 */
function fixedMonthAmount(month){
  const c=costOfMonth(month);
  const labor=costLabor(month);
  return Math.round(((Number(c.rent)||0)+(Number(c.water)||0)+labor+(Number(c.logistics)||0)+(Number(c.other)||0))*100)/100;
}
function dynRowHtml(c,s,mk,sl){
  return '<div class="dyn-row" data-card="'+c.id+'">'+
    '<div class="dn"><div class="nm">'+escHtml(c.name)+'</div><div class="mini">'+money(s.sale)+' 元/'+escHtml(c.unit||'份')+' · 成本 '+r3(s.unit)+'</div></div>'+
    '<input type="number" class="dynMake" inputmode="decimal" min="0" step="1" value="'+(mk>0?mk:'')+'" placeholder="0">'+
    '<input type="number" class="dynSell" inputmode="decimal" min="0" step="1" value="'+(sl>0?sl:'')+'" placeholder="0">'+
    '<button type="button" class="dyn-del" title="去掉这一项">×</button>'+
  '</div>';
}
/* 下拉里只放还没加进来的产品，全部加过就禁用 */
function dynPickOptions(){
  const sel=$('dynPick'); if(!sel)return;
  const used={};
  document.querySelectorAll('#dynList .dyn-row').forEach(function(r){used[r.dataset.card]=1;});
  const left=dynCards().filter(function(c){return !used[c.id];});
  sel.innerHTML=left.length
    ? left.map(function(c){return '<option value="'+c.id+'">'+escHtml(c.name)+'</option>';}).join('')
    : '<option value="">（产品都已列出）</option>';
  const btn=$('dynAddBtn'); if(btn)btn.disabled=!left.length;
}
function dynAddRow(){
  const sel=$('dynPick'); if(!sel||!sel.value)return;
  const c=dynCards().find(function(x){return x.id===sel.value;}); if(!c)return;
  const box=$('dynList'); if(!box)return;
  const mk=Number($('dynNewMake')&&$('dynNewMake').value)||0;
  const sl=Number($('dynNewSell')&&$('dynNewSell').value)||0;
  if(!(mk>0||sl>0)){toast('填一下制作量或售卖量');return;}
  if(!box.querySelector('.dyn-row'))box.innerHTML='';
  box.insertAdjacentHTML('beforeend',dynRowHtml(c,cardStats(c),mk,sl));
  if($('dynNewMake'))$('dynNewMake').value='';
  if($('dynNewSell'))$('dynNewSell').value='';
  dynPickOptions(); renderDynStat();
}
function renderDyn(date){
  const box=$('dynList'); if(!box)return;
  const ds=dynCards();
  const rec=S.records.find(function(r){return r.date===date;});
  const saved=(rec&&rec.dyn)?rec.dyn:{};
  if(!ds.length){
    box.innerHTML='<div class="mini">还没有可统计的产品：先到「成本卡」给产品填好售价，成本和毛利率会自动带出来。</div>';
  }else{
    const rows=ds.filter(function(c){const o=dynQtyOf(saved[c.id]);return o.make>0||o.sell>0;});
    box.innerHTML=rows.length
      ? rows.map(function(c){const o=dynQtyOf(saved[c.id]);return dynRowHtml(c,cardStats(c),o.make,o.sell);}).join('')
      : '<div class="mini" style="padding:4px 0">还没加产品：在上面选产品、填制作量和售卖量，点「加上这一项」。</div>';
  }
  renderDynStat(); dynPickOptions();
}
/* 产品贡献排名：按销量或销售额排，带占比 */
let rankBy='qty';
function renderRank(){
  const box=$('rankList'); if(!box)return;
  const map=dynMapFromForm();
  const rows=[];
  dynCards().forEach(function(c){
    const o=dynQtyOf(map[c.id]);
    if(!(o.sell>0))return;
    const s=cardStats(c);
    rows.push({name:c.name,unit:c.unit||'份',qty:o.sell,amt:Math.round(s.sale*o.sell*100)/100});
  });
  const key=rankBy==='amt'?'amt':'qty';
  rows.sort(function(a,b){return b[key]-a[key];});
  if(!rows.length){box.innerHTML='<div class="mini">填上售卖量后，这里按销量或销售额排出各产品的贡献。</div>';return;}
  const total=rows.reduce(function(a,r){return a+r[key];},0);
  const max=rows[0][key]||0;
  box.innerHTML=rows.map(function(r,i){
    const pct=total>0?Math.round(r[key]/total*1000)/10:0;
    const w=max>0?Math.max(Math.round(r[key]/max*100),2):0;
    const val=rankBy==='amt'?(money(r.amt)+' 元'):(r.qty+' '+r.unit);
    return '<div class="rank-row"><div class="rk">'+(i+1)+'</div>'+
      '<div class="rb"><div class="rn">'+escHtml(r.name)+'</div><div class="rbar"><i style="width:'+w+'%"></i></div></div>'+
      '<div class="rv">'+val+'<span class="mini">'+pct+'%</span></div></div>';
  }).join('');
}
/* 今日动态盈利：毛利率来自单品加权；盈亏 = 营业额基数×毛利率 − 月固定开支÷30 */
function renderDynStat(){
  const box=$('dynStat'); if(!box)return;
  const sum=dynSum(dynMapFromForm());
  const dstr=($('fDate')&&$('fDate').value)||todayStr();
  const fixedM=fixedMonthAmount(dstr.slice(0,7));
  const dayFixed=Math.round(fixedM/30*100)/100;
  if(!sum.makeQty&&!sum.qty){
    box.innerHTML='<div class="mini">上面填上制作量和售卖量，这里立刻算出当天的动态毛利率和盈亏。</div>';
    renderRank();
    return;
  }
  const rev=Number($('fRev').value)||0;
  const base=rev>0?rev:sum.sale;
  const grossOnBase=(rev>0&&Math.abs(rev-sum.sale)>0.5)
    ? (sum.rate!=null?Math.round(base*sum.rate/100*100)/100:null)
    : (sum.qty>0?sum.gross:null);
  /* 一份没卖出去：收入为 0，制作成本全记损耗 */
  const allLoss=sum.rate==null&&sum.qty<=0&&sum.cost>0;
  const profit=allLoss?Math.round((-sum.cost-dayFixed)*100)/100:(grossOnBase!=null?Math.round((grossOnBase-dayFixed)*100)/100:null);
  const pos=profit!=null&&profit>=0;
  const baseNote=(rev>0&&Math.abs(rev-sum.sale)>0.5)
    ? ('按日报总营业额 '+money(rev)+' 元算；售卖收入 '+money(sum.sale)+' 元 · 制作成本 '+money(sum.cost)+' 元（'+sum.pcs+' 个单品）')
    : ('售卖收入 '+money(sum.sale)+' 元 − 制作成本 '+money(sum.cost)+' 元（'+sum.pcs+' 个单品）');
  const fixedNote=fixedM>0
    ? ('当日动态开支 '+money(dayFixed))
    : '当日动态开支 0（该月运营成本还没填）';
  const grossLabel=(rev>0&&Math.abs(rev-sum.sale)>0.5)?'营业额毛利':'售卖毛利';
  box.innerHTML=
    '<div class="item"><div><div class="nm">动态毛利率</div><div class="mini">'+baseNote+'</div></div><div class="val" style="color:var(--accent)">'+(sum.rate==null?'—':sum.rate+'%')+'</div></div>'+
    '<div class="item"><div><div class="nm">动态盈亏</div><div class="mini">'+(allLoss?'全部损耗 '+money(sum.cost)+' 元':grossLabel+' '+(grossOnBase==null?'—':money(grossOnBase)+' 元'))+' − '+fixedNote+'</div></div><div class="val" style="color:'+(pos?'var(--ok)':'var(--warn)')+'">'+(profit==null?'—':(pos?'+':'')+money(profit)+' 元')+'</div></div>'+
    '<div class="mini" style="padding-top:8px">制作 '+sum.makeQty+' 份 · 售卖 '+sum.qty+' 份 · 剩余 '+sum.leftQty+' 份（损耗 '+money(sum.leftCost)+' 元）</div>'+
    '<div class="mini" style="padding-top:6px;border-top:1px dashed var(--line)">当日动态开支 = 运营成本页当月动态开支 ÷ 30，现为 '+money(fixedM)+' ÷ 30</div>';
  renderRank();
}
function submitDaily(){
  const date=$('fDate').value;
  if(!date){toast('先选营业日期');$('fDate').focus();return;}
  if(date>todayStr()){toast('不能填未来日期');return;}
  const rev=Number($('fRev').value);
  if(!rev||rev<=0){toast('总金额还没填');$('fRev').focus();return;}
  const dyn=dynMapFromForm();
  const rec={date:date,revenue:rev,weather:$('fWeather').value.trim(),dyn:dyn};
  S.records=S.records.filter(r=>r.date!==date);
  S.records.push(rec);
  const ds=dynSum(dyn);
  logAdd('daily','总营业额 '+money(rev)+' 元',(rec.weather?('天气 '+rec.weather):'')+(ds.makeQty?(' · 制作 '+ds.makeQty+' 份 / 售卖 '+ds.qty+' 份 / 动态毛利率 '+(ds.rate==null?'—':ds.rate+'%')):' · 未填制作量'));
  save(); toast('已保存 '+date+' 的日报'); loadDailyForm(); renderRecent(); renderRecords(); if(curView==='log')renderLog();
}

/* ============ 运营成本与盈亏平衡 ============ */
function costNum(id){const v=Number($(id).value);return isNaN(v)?0:v;}
/* 人工费模式：auto=人员模块自动汇总；manual=运营成本页手填总额（各店可只填总额，不必逐人录工资） */
function laborIsManual(){return S.costMode==='manual';}
function costCalc(){
  const rent=costNum('cRent'), water=costNum('cWater'), logistics=costNum('cLogistics'), other=costNum('cOther');
  const labor=laborIsManual()?costNum('cLabor'):staffFixedTotal(costMonth);
  const om=overallMargin();
  const margin=om.rate;
  const fixed=Math.round((rent+water+labor+logistics+other)*100)/100;
  const m=margin!=null?margin/100:0;
  const beMonth=(m>0)?Math.round(fixed/m*100)/100:0;
  const beDay=Math.round(beMonth/30*100)/100;
  return {rent,water,labor,logistics,other,margin,fixed,beMonth,beDay,marginSrc:om.src,marginDays:om.n};
}
function renderCost(){
  if(!costMonth)costMonth=curMonthStr();
  const mon=$('costMonth'); if(mon)mon.value=costMonth;
  const c=costOfMonth(costMonth);
  $('cRent').value=c.rent!=null?c.rent:'';
  $('cWater').value=c.water!=null?c.water:'';
  const manual=laborIsManual();
  const lab=$('cLabor');
  if(lab){
    lab.readOnly=!manual;
    lab.value=manual?(c.laborManual!=null?c.laborManual:''):staffFixedTotal(costMonth);
    lab.placeholder=manual?'填当月人工总额':'取自人员模块';
  }
  document.querySelectorAll('[data-labormode]').forEach(b=>b.classList.toggle('on',(b.dataset.labormode==='manual')===manual));
  const tip=$('cLaborTip');
  if(tip)tip.textContent=manual?'手填总额优先，人员模块可以不录工资':'自动取人员模块 '+costMonth+' 的固定工资合计';
  $('cLogistics').value=c.logistics!=null?c.logistics:'';
  $('cOther').value=c.other!=null?c.other:'';
  drawCost();
}
function drawCost(){
  const c=costCalc();
  const rateTxt=c.margin==null?'<span class="mini">待成本卡定价</span>':c.margin+'%';
  const rateSub=c.margin==null?'':(c.marginSrc==='dyn'?('按 '+c.marginDays+' 天单品销量加权'):'按成本卡定价，还没录单品销量');
  const hasBe=c.margin!=null&&c.margin>0;
  const beTxt=hasBe?money(c.beMonth)+' 元 / 月':'<span class="mini">—</span>';
  const beDayTxt=hasBe?money(c.beDay)+' 元 / 天':'<span class="mini">—</span>';
  $('costResult').innerHTML=
    `<div class="item"><div class="nm">月动态开支合计</div><div class="val">${money(c.fixed)} 元 / 月</div></div>
     <div class="item"><div style="min-width:0"><div class="nm">综合毛利率</div><div class="mini">${rateSub}</div></div><div class="val">${rateTxt}</div></div>
     <div class="item"><div class="nm">月保本营业额</div><div class="val">${beTxt}</div></div>
     <div class="item"><div class="nm">日均盈亏平衡点</div><div class="val" style="color:var(--accent)">${beDayTxt}</div></div>`;
}
function submitCost(){
  const rent=costNum('cRent'), water=costNum('cWater'), logistics=costNum('cLogistics'), other=costNum('cOther');
  const manual=laborIsManual();
  const labor=manual?costNum('cLabor'):staffFixedTotal(costMonth);
  const om=overallMargin();
  const ym=costMonth||curMonthStr();
  S.costByMonth=S.costByMonth||{};
  S.costByMonth[ym]={rent:rent||null,water:water||null,laborManual:manual?(labor||null):null,logistics:logistics||null,other:other||null};
  logAdd('cost','更新 '+ym+' 月度动态开支','房租（含物业） '+money(rent)+' · 水电 '+money(water)+' · 人工（'+(manual?'手填总额':'人员固定工资')+'） '+money(labor)+' · 物流 '+money(logistics)+' · 其它 '+money(other)+' · 综合毛利率 '+(om.rate==null?'待定价':om.rate+'%'));
  save(); drawCost(); toast('已保存 '+ym+' 的开支');
}
/* 切换「按人员自动 / 手填总额」：切到手填时把当前人员合计带进输入框，改个数字就行 */
function switchLaborMode(mode){
  const manual=mode==='manual';
  if(manual&&!laborIsManual()){
    const cur=staffFixedTotal(costMonth);
    const ym=costMonth||curMonthStr();
    const c0=costOfMonth(ym);
    if(c0.laborManual==null&&cur>0){
      S.costByMonth=S.costByMonth||{};
      S.costByMonth[ym]=Object.assign({},c0,{laborManual:Math.round(cur*100)/100});
    }
  }
  S.costMode=manual?'manual':'auto';
  save(); renderCost();
  toast(manual?'已切换手填总额，可直接填当月人工':'已切回按人员自动汇总');
}
