/* ============ 人员管理（全职 / 兼职，底薪扣缺勤款 + 超额利润提成均分） ============ */
const STAFF_ROLES=['店长','烧汤师傅','面点师傅','油炸师傅','售卖员','收银','收碗'];
const SKILLS=['烧汤','煎包','面点','油炸','售卖'];
const MAIN_ROLES=['烧汤','煎包','面点','油炸','售卖','后勤'];
const MANAGER='店长';
const ATT_OPTS=[['work','出勤'],['rest','休息'],['leave','请假']];
let staffMonth=curMonthStr();
let attDate=todayStr();
let editingId=null;

function curMonthStr(){const d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1);}
function escStaff(s){return String(s==null?'':s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function monthRevenue(m){return Math.round(S.records.filter(r=>r.date&&r.date.indexOf(m)===0).reduce((a,r)=>a+(typeof recNet==='function'?recNet(r):(Number(r.revenue)||0)),0)*100)/100;}
function attendDays(e,m){const d=e.attend||{};let n=0;Object.keys(d).forEach(k=>{if(k.indexOf(m)===0&&(d[k]==='work'||d[k]==='overtime'))n++;});return n;}
/* 当月日历天数（日工资分母，与十月表口径：基本工资 ÷ 31） */
function daysInMonth(m){const p=String(m).split('-').map(Number);return new Date(p[0],p[1],0).getDate();}
/* 逐日考勤统计：rest=公休，leave=请假（均计缺勤） */
function countAttend(e,m,kind){
  const d=e.attend||{};let n=0;
  Object.keys(d).forEach(k=>{
    if(k.indexOf(m)!==0)return;
    if(kind==='rest'&&d[k]==='rest')n++;
    if(kind==='leave'&&d[k]==='leave')n++;
  });
  return n;
}
/* 考勤口径：rest=逐日考勤板已确认休息的实际天数；restLimit=表单填的可公休天数（上限，不进工资表公休列）；请假按每日考勤板统计；实出勤=应出勤-实际休息-请假 */
function attendance(e,m){
  const total=daysInMonth(m);
  const ma=(e.monthAtt||{})[m]||{};
  const rest=countAttend(e,m,'rest');
  const restLimit=ma.restLimit!=null?(Number(ma.restLimit)||0):null;
  const leave=countAttend(e,m,'leave');
  const work=Math.max(total-rest-leave,0);
  const hours=Number(ma.hours)||0;
  return {total,rest,restLimit,leave,work,hours};
}

function staffCfg(){
  if(!S.staffCfg)S.staffCfg={};
  if(S.staffCfg.poolRate==null)S.staffCfg.poolRate=20;
  return S.staffCfg;
}
/* 人工费取数：手填总额优先，否则取人员模块固定工资合计 */
function costLabor(){
  const c=S.cost||{};
  if(c.laborMode==='manual'){const v=Number(c.laborManual);return isFinite(v)?Math.round(v*100)/100:0;}
  return staffFixedTotal(staffMonth);
}
/* 月保本营业额：固定开支 ÷ 成本卡实际综合毛利率（与运营成本页同口径） */
function beMonthly(){
  const c=S.cost||{};
  const water=(Number(c.waterFee)||0)+(Number(c.elecFee)||0)+(Number(c.water)||0);
  const fixed=(Number(c.rent)||0)+(Number(c.dorm)||0)+water+costLabor()+(Number(c.logistics)||0)+(Number(c.other)||0);
  const om=typeof effMargin==='function'?effMargin():overallMargin();
  const m=om.rate!=null?om.rate/100:0;
  const be=(fixed>0&&m>0)?Math.round(fixed/m*100)/100:0;
  return {fixed,be,margin:om.rate};
}
/* 超额利润（超额毛利）：当月营业额×综合毛利率 − 固定开支；不足保本记 0 */
function monthProfit(rev){const {fixed,margin}=beMonthly();const m=margin!=null?margin/100:0;return Math.max(Math.round((rev*m-fixed)*100)/100,0);}

function staffWage(e,m,avgComm){
  const att=attendance(e,m);
  const base=Number(e.base)||0;
  const hourly=Number(e.hourly)||0;
  const days=att.work;
  let fixed,deduct=0,byHour=false;
  if(e.type==='temp'){
    if(hourly>0&&att.hours>0){
      byHour=true;
      fixed=Math.round(hourly*att.hours*100)/100;
    }else{
      fixed=Math.round(base*days*100)/100;
    }
  }else{
    const dayWage=att.total>0?base/att.total:0;
    deduct=Math.round(dayWage*att.leave*100)/100;
    fixed=Math.max(Math.round((base-deduct)*100)/100,0);
  }
  /* 全勤奖：仅全职。当月无请假，且实际休息天数不超过可公休天数；可公休留空则不限休息天数；兼职无全勤、不参与出勤/休息考核，奖金恒为 0 */
  const bonusRaw=Number(e.attBonus)||0;
  const restOk=att.restLimit==null||att.rest<=att.restLimit;
  const bonus=(e.type!=='temp'&&att.leave===0&&restOk)?Math.round(bonusRaw*100)/100:0;
  const comm=Math.round((Number(avgComm)||0)*100)/100;
  const total=Math.round((fixed+bonus+comm)*100)/100;
  return {att,days,fixed,deduct,bonus,comm,total,byHour,hours:att.hours,hourly};
}
/* 当月固定工资合计：全职底薪扣缺勤款＋兼职（时薪×工时 或 日薪×出勤天数），不含提成池，供运营成本页自动取数 */
function staffFixedTotal(m){
  const mm=m||staffMonth;
  const on=S.staff.filter(e=>e.status==='on');
  return Math.round(on.reduce((a,e)=>a+staffWage(e,mm,0).fixed,0)*100)/100;
}

function renderStaff(){
  syncBaseLabel();
  const m=$('staffMonth'); if(m)m.value=staffMonth;
  const rev=monthRevenue(staffMonth);
  const revEl=$('staffMonthRev'); if(revEl)revEl.value=money(rev)+' 元';
  const {be}=beMonthly();
  const profit=monthProfit(rev);
  const cfg=staffCfg();
  const pool=Math.round(profit*(Number(cfg.poolRate)||0)/100*100)/100;
  const on=S.staff.filter(e=>e.status==='on');
  const avg=on.length?Math.round(pool/on.length*100)/100:0;

  const setRate=$('stPoolRate'); if(setRate&&document.activeElement!==setRate)setRate.value=cfg.poolRate;
  const beEl=$('beMonthVal'); if(beEl)beEl.textContent=be>0?money(be)+' 元':'未填固定开支';
  const pfEl=$('profitVal'); if(pfEl)pfEl.textContent=profit>0?money(profit)+' 元':'0 元（未超保本点）';
  const poolEl=$('poolVal'); if(poolEl)poolEl.textContent=money(pool)+' 元';
  const avgEl=$('avgCommVal'); if(avgEl)avgEl.textContent=on.length?money(avg)+' 元/人':'—';

  renderStaffSummary(rev,pool,on);
  renderStaffList();
  renderAttBoard();
  renderPayroll(pool,avg,on);
}

function renderStaffSummary(rev,pool,on){
  let fixedSum=0; on.forEach(e=>{fixedSum+=staffWage(e,staffMonth,0).fixed;});
  /* 与运营成本页同一口径：手填总额时以手填数计入人工，避免两页数字对不上 */
  const manual=laborIsManual();
  const base=manual?costLabor():fixedSum;
  const total=Math.round((base+pool)*100)/100;
  const ratio=rev>0?Math.round(total/rev*1000)/10:0;
  const box=$('staffSummary'); if(!box)return;
  box.innerHTML=[
    ['在岗人数', on.length+' 人'],
    [manual?'当月人工合计（手填）':'当月人工合计', money(total)+' 元'],
    ['人工占营业额', rev>0?ratio+'%':'待填日报']
  ].map(([k,v])=>`<div class="field"><label>${k}</label><div style="font-weight:700;font-size:17px">${v}</div></div>`).join('');
}

function skillTags(e){
  const main=e.role||'';
  const extra=(Array.isArray(e.skills)?e.skills:[]).filter(s=>SKILLS.includes(s)&&s!==main);
  let html='';
  if(main===MANAGER)html+=`<span class="tag manager">${escStaff(main)}</span>`;
  else if(MAIN_ROLES.includes(main))html+=`<span class="tag ok">${escStaff(main)}</span>`;
  extra.forEach(s=>{html+=`<span class="tag gray">${escStaff(s)}</span>`;});
  return html;
}
function renderStaffList(){
  const box=$('staffList'); if(!box)return;
  if(!S.staff.length){box.innerHTML='<div class="mini">还没有人员，先在上面添加。</div>';return;}
  box.innerHTML=S.staff.map(e=>{
    const tag=e.type==='temp'?'兼职':'全职';
    const baseTxt=e.type==='temp'?(e.hourly?('时薪 '+money(e.hourly||0)+' 元/时'):'未填时薪'):('底薪 '+money(e.base||0)+' 元/月');
    const leaveTxt=e.leaveDate?` · 离职 ${escStaff(e.leaveDate)}`:'';
    return `<div class="item">
      <div>
        <div class="nm">${escStaff(e.name)} ${skillTags(e)}</div>
        <div class="sub">${tag} · ${baseTxt}${leaveTxt}</div>
      </div>
      <div class="bar" style="margin-left:auto">
        <button class="btn plain" data-act="edit" data-id="${e.id}">改</button>
        <button class="btn plain" data-act="del" data-id="${e.id}">删</button>
      </div>
    </div>`;
  }).join('');
}

function renderAttBoard(){
  const box=$('attBoard'); if(!box)return;
  const d=$('attDate'); if(d)d.value=attDate;
  const on=S.staff.filter(e=>e.status==='on');
  if(!on.length){box.innerHTML='<div class="mini">暂无在职人员。</div>';return;}
  box.innerHTML=on.map(e=>{
    const cur=(e.attend||{})[attDate]||'';
    const btns=ATT_OPTS.map(([v,lab])=>`<button type="button" class="seg-btn ${cur===v?'on':''}" data-att="${v}" data-id="${e.id}" style="flex:0 1 auto;padding:6px 10px;font-size:12.5px">${lab}</button>`).join('');
    const ma=(e.monthAtt||{})[staffMonth]||{};
    const hours=ma.hours==null?'':ma.hours;
    /* 兼职工时框仅在当天选“出勤”时显示；休息/请假状态下不显示工时 */
    const showHours=e.type==='temp'&&cur==='work';
    const hourField=showHours?`<label class="mini" style="margin-right:12px">工时(小时) <input type="number" min="0" id="mh-${e.id}" value="${hours}" style="width:64px"></label>`:'';
    return `<div class="item">
      <div class="nm" style="min-width:74px">${escStaff(e.name)}</div>
      <div class="bar">${btns}${hourField}</div>
    </div>`;
  }).join('');
  on.forEach(e=>{
    const h=$('mh-'+e.id);
    if(h)h.onchange=()=>setMonthAtt(e,'hours',h.value);
  });
}

function renderPayroll(pool,avg,on){
  const body=$('payBody'); const sum=$('paySum'); if(!body)return;
  if(!on.length){body.innerHTML='<tr><td colspan="10" class="mini">暂无在职人员。</td></tr>';if(sum)sum.textContent='';return;}
  let sf=0,ded=0,bonusSum=0;
  body.innerHTML=on.map(e=>{
    const w=staffWage(e,staffMonth,avg);
    sf+=w.fixed; ded+=w.deduct; bonusSum+=w.bonus;
    const att=w.att;
    const baseTxt=w.byHour?`时薪 ${money(w.hourly)} 元/时`:(e.type==='temp'?`日薪 ${money(e.base||0)} 元/天`:`${money(e.base||0)}`);
    const workTxt=w.byHour?`${w.hours} 小时`:(e.type==='temp'?`${att.work} 天`:att.work);
    const deductTxt=e.type==='temp'?'—':money(w.deduct);
    return `<tr>
      <td>${escStaff(e.name)}</td>
      <td>${baseTxt}</td>
      <td>${att.total}</td>
      <td>${att.rest}</td>
      <td>${att.leave}</td>
      <td>${workTxt}</td>
      <td>${deductTxt}</td>
      <td>${e.type==='temp'?'—':money(w.bonus)}</td>
      <td>${money(w.comm)}</td>
      <td><b>${money(w.total)}</b></td>
    </tr>`;
  }).join('')+`<tr><td colspan="7" class="mini">合计</td><td><b>${money(bonusSum)}</b></td><td><b>${money(pool)}</b></td><td><b>${money(Math.round((sf+bonusSum+pool)*100)/100)}</b></td></tr>`;
  if(sum)sum.textContent=`固定部分合计 ${money(sf)} 元，全勤奖 ${money(bonusSum)} 元，缺勤扣款 ${money(ded)} 元，提成池 ${money(pool)} 元（人均 ${money(avg)} 元），应发合计 ${money(Math.round((sf+bonusSum+pool)*100)/100)} 元。`;
}

/* 月度考勤录入：兼职工时（请假、休息由每日考勤板统计，不在此录） */
function setMonthAtt(e,key,val){
  if(!e.monthAtt)e.monthAtt={};
  if(!e.monthAtt[staffMonth])e.monthAtt[staffMonth]={};
  const row=e.monthAtt[staffMonth];
  if(val===''){delete row[key];}
  else{const n=Number(val);row[key]=isNaN(n)?0:n;}
  save(); renderStaff();
}

function collectStaffForm(){
  const type=$('stType').value;
  const hv=$('stHourly')?$('stHourly').value.trim():'';
  const bv=$('stBase')?$('stBase').value.trim():'';
  const bn=$('stBonus')?$('stBonus').value.trim():'';
  const mainBtn=document.querySelector('[data-skill-main].on');
  const role=mainBtn?mainBtn.dataset.skillMain:'';
  const skills=[...document.querySelectorAll('[data-skill-tag].on')].map(b=>b.dataset.skillTag);
  return {
    name:$('stName').value.trim(),
    role,
    skills,
    type,
    base:type==='full'?(Number(bv)||0):0,
    hourly:type==='temp'&&hv!==''?Number(hv):null,
    attBonus:type==='full'&&bn!==''?Number(bn):null,
    start:$('stStart').value,
    leaveDate:$('stEnd').value||null
  };
}
/* 用工类型互斥：全职只显示月底薪，兼职只显示小时工资（hidden 属性 + style.display 双保险，避免 grid 覆盖） */
function syncBaseLabel(){
  const temp=$('stType').value==='temp';
  const bw=$('stBaseWrap'); if(bw){bw.hidden=temp;bw.style.display=temp?'none':'';}
  const hw=$('stHourlyWrap'); if(hw){hw.hidden=!temp;hw.style.display=!temp?'none':'';}
  const fw=$('stFullWrap'); if(fw){fw.hidden=temp;fw.style.display=temp?'none':'';}
  const lab=$('stBaseLabel'); if(lab)lab.textContent='月底薪（元/月）';
}
function onTypeChange(){ syncBaseLabel(); }
/* 人员页四选一：每日考勤 / 添加人员 / 工资结算 / 提成设置 */
function switchStaffSeg(seg){
  const panels={att:'seg-staff-att',form:'seg-staff-form',pay:'seg-staff-pay',set:'seg-staff-set'};
  Object.keys(panels).forEach(k=>{const el=$(panels[k]);if(el)el.hidden=k!==seg;});
  document.querySelectorAll('[data-staffseg]').forEach(b=>b.classList.toggle('on',b.dataset.staffseg===seg));
}
function resetStaffForm(){
  editingId=null;
  ['stName','stStart','stEnd','stBase','stHourly','stRest','stBonus'].forEach(id=>{const el=$(id);if(el)el.value='';});
  document.querySelectorAll('[data-skill-main]').forEach(b=>b.classList.remove('on'));
  document.querySelectorAll('[data-skill-tag]').forEach(b=>b.classList.remove('on'));
  $('stType').value='full';
  $('staffFormTitle').textContent='添加人员';
  $('btnStaffSave').textContent='保存人员';
  $('btnStaffCancel').hidden=true;
  syncBaseLabel();
}
function fillStaffForm(e){
  editingId=e.id;
  $('stName').value=e.name;$('stType').value=e.type;
  document.querySelectorAll('[data-skill-main]').forEach(b=>b.classList.toggle('on',b.dataset.skillMain===e.role));
  document.querySelectorAll('[data-skill-tag]').forEach(b=>b.classList.toggle('on',(e.skills||[]).includes(b.dataset.skillTag)));
  $('stBase').value=e.base==null?'':e.base;
  $('stHourly').value=e.hourly==null?'':e.hourly;
  const ma=(e.monthAtt||{})[staffMonth]||{};
  $('stBonus').value=(e.type!=='temp'&&e.attBonus!=null)?e.attBonus:'';
  $('stRest').value=(e.type!=='temp'&&ma.restLimit!=null)?ma.restLimit:'';
  $('stStart').value=e.start;
  $('stEnd').value=e.leaveDate||'';
  $('staffFormTitle').textContent='修改人员';
  $('btnStaffSave').textContent='保存修改';
  $('btnStaffCancel').hidden=false;
  syncBaseLabel();
  switchStaffSeg('form');
}
function staffSave(){
  const f=collectStaffForm();
  if(!f.name){toast('先填姓名');return;}
  let e;
  if(editingId){
    e=S.staff.find(x=>x.id===editingId);
    if(e){Object.assign(e,f);logAdd('staff','修改',f.name);}
  }else{
    f.id='e'+Math.random().toString(36).slice(2,8);
    f.attend={};
    e=f;
    S.staff.push(f);
    logAdd('staff','新增',f.name);
  }
  /* 填了离职日期即视为离职，不参与当月工资与考勤；留空为在职。可公休天数仅全职记录，兼职不设公休上限 */
  if(e){
    e.status=e.leaveDate?'off':'on';
    if(!e.monthAtt)e.monthAtt={};
    if(!e.monthAtt[staffMonth])e.monthAtt[staffMonth]={};
    const row=e.monthAtt[staffMonth];
    if(e.type==='temp'){
      delete row.restLimit;
    }else{
      const restVal=$('stRest')?$('stRest').value.trim():'';
      if(restVal===''){delete row.restLimit;}
      else{row.restLimit=Number(restVal)||0;}
    }
  }
  save(); resetStaffForm(); renderStaff(); toast('已保存');
}
function savePoolRate(){
  const cfg=staffCfg();
  cfg.poolRate=Number($('stPoolRate').value)||0;
  save(); renderStaff();
}

function bindStaffEvents(){
  const list=$('staffList');
  if(list)list.addEventListener('click',ev=>{
    const btn=ev.target.closest('button[data-act]'); if(!btn)return;
    const e=S.staff.find(x=>x.id===btn.dataset.id); if(!e)return;
    if(btn.dataset.act==='edit'){fillStaffForm(e);}
    else if(btn.dataset.act==='del'){
      if(confirm('删除 '+e.name+'？考勤记录一并删除。')){
        S.staff=S.staff.filter(x=>x.id!==e.id);
        save(); renderStaff(); toast('已删除');
      }
    }
  });
  const board=$('attBoard');
  if(board)board.addEventListener('click',ev=>{
    const btn=ev.target.closest('button[data-att]'); if(!btn)return;
    const e=S.staff.find(x=>x.id===btn.dataset.id); if(!e)return;
    if(!e.attend)e.attend={};
    const cur=e.attend[attDate];
    if(cur===btn.dataset.att)delete e.attend[attDate]; else e.attend[attDate]=btn.dataset.att;
    save();
    renderAttBoard(); renderStaff();
  });
  const mon=$('staffMonth'); if(mon)mon.addEventListener('change',()=>{staffMonth=mon.value||curMonthStr();renderStaff();});
  const ad=$('attDate'); if(ad)ad.addEventListener('change',()=>{attDate=ad.value||todayStr();renderAttBoard();});
  const ty=$('stType'); if(ty)ty.addEventListener('change',onTypeChange);
  document.querySelectorAll('[data-skill-main]').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('[data-skill-main]').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');
  });
  document.querySelectorAll('[data-skill-tag]').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
  document.querySelectorAll('[data-staffseg]').forEach(b=>b.onclick=()=>switchStaffSeg(b.dataset.staffseg));
  const pr=$('stPoolRate'); if(pr)pr.addEventListener('change',savePoolRate);
  const bs=$('btnStaffSave'); if(bs)bs.addEventListener('click',staffSave);
  const cc=$('btnStaffCancel'); if(cc)cc.addEventListener('click',resetStaffForm);
}

bindStaffEvents();
