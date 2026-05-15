// ── NAV ──────────────────────────────────────────────
document.getElementById('hamburger').onclick=()=>document.getElementById('navLinks').classList.toggle('open');
window.addEventListener('scroll',()=>{
  const nb=document.getElementById('navbar');
  nb.style.boxShadow=window.scrollY>50?'0 4px 20px rgba(107,63,30,.15)':'none';
  document.getElementById('backTop').style.display=window.scrollY>400?'block':'none';
  document.querySelectorAll('.nav-link').forEach(l=>{
    const sec=document.querySelector(l.getAttribute('href'));
    if(sec){const r=sec.getBoundingClientRect();if(r.top<=80&&r.bottom>80)l.classList.add('active');else l.classList.remove('active');}
  });
});
document.getElementById('backTop').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});

// ── TOAST ─────────────────────────────────────────────
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500);}

// ── FOOD GRID ─────────────────────────────────────────
let activeFilter='all',searchTerm='';
function renderFoods(){
  const grid=document.getElementById('foodGrid');
  let list=FOODS.filter(f=>{
    const matchFilter=activeFilter==='all'||f.zone===activeFilter||f.cat===activeFilter;
    const matchSearch=!searchTerm||f.name.toLowerCase().includes(searchTerm)||f.hindi.includes(searchTerm)||(f.short&&f.short.toLowerCase().includes(searchTerm));
    return matchFilter&&matchSearch;
  });
  if(!list.length){grid.innerHTML='<p style="text-align:center;grid-column:1/-1;color:var(--text2);padding:2rem">No foods found. Try a different search!</p>';return;}
  grid.innerHTML=list.map(f=>`
    <div class="food-card ${f.zone}" onclick="openFoodModal(${f.id})">
      <div class="food-emoji">${f.emoji}</div>
      <div class="food-name">${f.name}</div>
      <div class="food-hindi">${f.hindi}</div>
      <div class="food-gi-row">
        <span class="gi-badge ${f.zone}">GI ${f.gi}</span>
        <span class="food-cat">${f.cat}</span>
      </div>
      <div class="food-short">${f.short||''}</div>
    </div>`).join('');
}
document.getElementById('filterRow').onclick=e=>{
  const b=e.target.closest('.filt');if(!b)return;
  document.querySelectorAll('.filt').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');activeFilter=b.dataset.f;renderFoods();
};
document.getElementById('foodSearch').oninput=e=>{searchTerm=e.target.value.toLowerCase().trim();renderFoods();};

function openFoodModal(id){
  const f=FOODS.find(x=>x.id===id);if(!f)return;
  const zoneLabel={green:'✅ Safe for Diabetics',yellow:'⚠️ Eat in Moderation',red:'❌ Best to Avoid'};
  document.getElementById('foodModalContent').innerHTML=`
    <div class="modal-food-emoji">${f.emoji}</div>
    <div class="modal-title">${f.name}</div>
    <div class="modal-hindi">${f.hindi}</div>
    <div class="modal-gi">
      <span class="modal-badge ${f.zone}">${zoneLabel[f.zone]}</span>
      <span class="modal-badge" style="background:var(--brown)">GI: ${f.gi}</span>
    </div>
    <div class="modal-section"><h4>✅ Benefits for Diabetics</h4><ul class="modal-list">${(f.benefits||[]).map(b=>`<li>${b}</li>`).join('')}</ul></div>
    <div class="modal-section"><h4>⚠️ Cautions & Tips</h4><ul class="modal-list">${(f.cautions||[]).map(c=>`<li>${c}</li>`).join('')}</ul></div>`;
  document.getElementById('foodModal').classList.add('open');
}
document.getElementById('foodModalClose').onclick=()=>document.getElementById('foodModal').classList.remove('open');
document.getElementById('foodModal').onclick=e=>{if(e.target===document.getElementById('foodModal'))document.getElementById('foodModal').classList.remove('open');};
renderFoods();

// ── GI CHART ──────────────────────────────────────────
let giChart=null;
function renderGiChart(cat){
  const d=CHART_DATA[cat];
  const colors=d.values.map(v=>v<55?'rgba(58,140,74,.8)':v<70?'rgba(212,160,23,.8)':'rgba(192,57,43,.8)');
  if(giChart)giChart.destroy();
  giChart=new Chart(document.getElementById('giCanvas'),{
    type:'bar',
    data:{labels:d.labels,datasets:[{label:'Glycemic Index',data:d.values,backgroundColor:colors,borderRadius:8}]},
    options:{responsive:true,plugins:{legend:{display:false},tooltip:{callbacks:{label:ctx=>{const l=ctx.raw<55?'Safe':ctx.raw<70?'Moderate':'High Risk';return `GI: ${ctx.raw} — ${l}`;}}}},
      scales:{y:{beginAtZero:true,max:100,grid:{color:'rgba(107,63,30,.08)'},ticks:{color:'#5a3825'}},x:{grid:{display:false},ticks:{color:'#5a3825',font:{size:11}}}}}
  });
}
document.getElementById('chartTabs').onclick=e=>{
  const b=e.target.closest('.ctab');if(!b)return;
  document.querySelectorAll('.ctab').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');renderGiChart(b.dataset.c);
};
renderGiChart('grains');

// ── SUGAR TRACKER ─────────────────────────────────────
let readings=JSON.parse(localStorage.getItem('sugar_readings')||'[]');
let sugarChart=null;
document.getElementById('readDate').value=new Date().toISOString().slice(0,16);

function saveReadings(){localStorage.setItem('sugar_readings',JSON.stringify(readings));}
function getZone(v,type){
  if(type==='fasting')return v<100?'green':v<126?'yellow':'red';
  if(type==='postmeal')return v<140?'green':v<200?'yellow':'red';
  return v<140?'green':v<180?'yellow':'red';
}
function renderTracker(){
  const list=document.getElementById('readingsList');
  const clearBtn=document.getElementById('clearBtn');
  if(!readings.length){list.innerHTML='<p class="empty-sm">🏠 Add your first reading to start your journey!</p>';clearBtn.style.display='none';updateTrackerStats();renderSugarChart();return;}
  clearBtn.style.display='block';
  list.innerHTML=[...readings].reverse().map((r,i)=>{
    const z=getZone(r.val,r.type);
    return `<div class="reading-item">
      <div><div class="reading-val ${z}">${r.val} mg/dL</div><div style="font-size:.75rem;color:var(--text2)">${r.type} • ${r.note||''}</div></div>
      <div style="font-size:.75rem;color:var(--text2);text-align:right">${new Date(r.date).toLocaleDateString('en-IN')}<br/>${new Date(r.date).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</div>
    </div>`;
  }).join('');
  updateTrackerStats();renderSugarChart();
}
function updateTrackerStats(){
  const el=document.getElementById('trackerStats');
  if(!readings.length){el.innerHTML='';return;}
  const avg=Math.round(readings.reduce((s,r)=>s+r.val,0)/readings.length);
  const last=readings[readings.length-1];
  const z=getZone(last.val,last.type);
  el.innerHTML=`<span class="stat-chip">Avg: ${avg} mg/dL</span><span class="stat-chip" style="color:var(--${z})">Last: ${last.val}</span>`;
}
function renderSugarChart(){
  const recent=readings.slice(-15);
  if(sugarChart)sugarChart.destroy();
  if(!recent.length)return;
  sugarChart=new Chart(document.getElementById('sugarChart'),{
    type:'line',
    data:{
      labels:recent.map(r=>new Date(r.date).toLocaleDateString('en-IN',{month:'short',day:'numeric'})),
      datasets:[{label:'Blood Sugar',data:recent.map(r=>r.val),borderColor:'var(--orange)',backgroundColor:'rgba(232,121,58,.1)',borderWidth:2.5,tension:.4,fill:true,pointBackgroundColor:recent.map(r=>{const z=getZone(r.val,r.type);return z==='green'?'#3a8c4a':z==='yellow'?'#d4a017':'#c0392b';}),pointRadius:5}]
    },
    options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:false,grid:{color:'rgba(107,63,30,.08)'},ticks:{color:'#5a3825'}},x:{grid:{display:false},ticks:{color:'#5a3825',font:{size:10}}}}}
  });
}
document.getElementById('addReadingBtn').onclick=()=>{
  const val=parseInt(document.getElementById('sugarVal').value);
  const type=document.getElementById('readType').value;
  const note=document.getElementById('mealNote').value;
  const date=document.getElementById('readDate').value;
  if(!val||val<40||val>600){showToast('Please enter a valid sugar reading (40–600)');return;}
  readings.push({val,type,note,date:date||new Date().toISOString()});
  saveReadings();renderTracker();
  document.getElementById('sugarVal').value='';document.getElementById('mealNote').value='';
  showToast('Reading added! 📊');
};
document.getElementById('clearBtn').onclick=()=>{if(confirm('Clear all readings?')){readings=[];saveReadings();renderTracker();}};
renderTracker();

// ── MEAL ANALYZER ─────────────────────────────────────
const quickFoods=['White Rice','Wheat Roti','Dal','Sabzi','Curd','Salad','Paneer','Egg','Chicken','Fish','Samosa','Chai','Green Tea','Fruit'];
let selectedFoods=[];
document.getElementById('mealPills').innerHTML=quickFoods.map(f=>`<button class="pill" onclick="toggleFood('${f}',this)">${f}</button>`).join('');

function toggleFood(name,btn){
  const idx=selectedFoods.indexOf(name);
  if(idx===-1){selectedFoods.push(name);btn.classList.add('active');}
  else{selectedFoods.splice(idx,1);btn.classList.remove('active');}
  renderSelectedFoods();
}
function renderSelectedFoods(){
  const el=document.getElementById('selFoods');
  if(!selectedFoods.length){el.innerHTML='<p class="empty-sm">No foods selected yet!</p>';return;}
  el.innerHTML=selectedFoods.map(f=>`<div class="sel-chip">${f}<button onclick="removeFood('${f}')">×</button></div>`).join('');
}
function removeFood(name){
  selectedFoods=selectedFoods.filter(f=>f!==name);
  document.querySelectorAll('.pill').forEach(p=>{if(p.textContent===name)p.classList.remove('active');});
  renderSelectedFoods();
}
document.getElementById('addCustom').onclick=()=>{
  const v=document.getElementById('customFood').value.trim();
  if(v&&!selectedFoods.includes(v)){selectedFoods.push(v);renderSelectedFoods();document.getElementById('customFood').value='';}
};
document.getElementById('analyzeBtn').onclick=()=>{
  if(!selectedFoods.length){showToast('Please select at least one food!');return;}
  const highGI=['White Rice','Maida','Naan','Samosa','Potato','Watermelon','Banana','Gulab Jamun','Ice Cream','Chai'];
  const medGI=['Brown Rice','Bajra','Mango','Sweet Potato','Fruit'];
  const lowGI=['Dal','Sabzi','Salad','Paneer','Curd','Green Tea','Sprouts','Egg','Fish','Chicken','Wheat Roti'];
  let high=0,med=0,low=0;
  selectedFoods.forEach(f=>{
    const fu=f;
    if(highGI.some(h=>fu.includes(h)))high++;
    else if(medGI.some(h=>fu.includes(h)))med++;
    else low++;
  });
  const total=selectedFoods.length;
  const score=Math.round((high*75+med*55+low*35)/total);
  const zone=score<50?'green':score<65?'yellow':'red';
  const zoneText={green:'🟢 Low Sugar Impact',yellow:'🟡 Moderate Sugar Impact',red:'🔴 High Sugar Impact'};
  const tips=[];
  if(high>0)tips.push('Reduce high-GI items like rice, maida, sweets');
  if(!selectedFoods.some(f=>['Dal','Sabzi','Salad','Egg','Paneer','Chicken','Fish'].some(g=>f.includes(g))))tips.push('Add protein/fiber: dal, salad, or curd to slow sugar absorption');
  if(selectedFoods.some(f=>f.includes('Rice')))tips.push('Eat dal and sabzi before rice — reduces sugar spike by 20%');
  tips.push('Take a 10-minute walk after this meal');
  document.getElementById('analysisResult').innerHTML=`
    <div class="analysis-header">
      <div class="bmi-num" style="font-size:2.5rem;color:var(--${zone})">${score}</div>
      <div style="font-size:.85rem;color:var(--text2)">Estimated Glycemic Load Score</div>
      <div class="bmi-cat" style="color:var(--${zone})">${zoneText[zone]}</div>
    </div>
    <div style="margin:.5rem 0;font-size:.85rem;color:var(--text2)">Foods: <strong>${selectedFoods.join(', ')}</strong></div>
    <div class="analysis-gi-bar"><div class="analysis-marker" style="left:${Math.min(score,98)}%"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:.72rem;color:var(--text2);margin-bottom:.8rem"><span>Low (0)</span><span>Medium (55)</span><span>High (100)</span></div>
    <div class="analysis-tips"><h4>💡 Suggestions for this meal:</h4><ul class="modal-list">${tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`;
};

// ── BMI ───────────────────────────────────────────────
document.getElementById('calcBmi').onclick=()=>{
  const h=parseFloat(document.getElementById('bH').value);
  const w=parseFloat(document.getElementById('bW').value);
  const age=parseInt(document.getElementById('bA').value);
  const fam=document.getElementById('bFam').value;
  const act=document.getElementById('bAct').value;
  if(!h||!w||h<100||h>250||w<20||w>300){showToast('Please enter valid height & weight');return;}
  const bmi=(w/((h/100)**2)).toFixed(1);
  const bmiNum=parseFloat(bmi);
  let cat,col,indianNote;
  if(bmiNum<18.5){cat='Underweight';col='#3a8c4a';indianNote='Low BMI but Indians still at risk if waist >80cm (women) or >90cm (men).';}
  else if(bmiNum<23){cat='Normal (Indian Range)';col='#3a8c4a';indianNote='Ideal for Indians. Maintain with diet & exercise.';}
  else if(bmiNum<27.5){cat='Overweight';col='#d4a017';indianNote='Indians face insulin resistance at lower BMI than global standards.';}
  else{cat='Obese';col='#c0392b';indianNote='High diabetes risk. Losing 5–7% body weight significantly reduces risk.';}
  let riskScore=0;
  if(bmiNum>=23)riskScore+=2;if(bmiNum>=27.5)riskScore+=2;
  if(fam==='one')riskScore+=1;if(fam==='both')riskScore+=3;
  if(age>40)riskScore+=1;if(age>55)riskScore+=1;
  if(act==='low')riskScore+=2;if(act==='moderate')riskScore+=1;
  const riskLabel=riskScore<=2?'Low Risk':riskScore<=5?'Moderate Risk':'High Risk';
  const riskColor=riskScore<=2?'#3a8c4a':riskScore<=5?'#d4a017':'#c0392b';
  const markerPos=Math.min(((bmiNum-15)/25)*100,100);
  document.getElementById('bmiResult').innerHTML=`
    <div class="bmi-num" style="color:${col}">${bmi}</div>
    <div class="bmi-cat" style="color:${col}">${cat}</div>
    <div class="bmi-meter"><div class="bmi-marker" style="left:${markerPos}%"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:.72rem;color:var(--text2);margin-bottom:1rem"><span>15</span><span>18.5</span><span>23</span><span>27.5</span><span>40</span></div>
    <div style="background:var(--warm);border-radius:10px;padding:.8rem;margin-bottom:.8rem;font-size:.88rem;color:var(--text2)">${indianNote}</div>
    <div class="risk-items">
      <div class="risk-item"><span style="font-size:1.2rem">⚠️</span><span>Diabetes Risk: <strong style="color:${riskColor}">${riskLabel}</strong> (Score: ${riskScore}/9)</span></div>
      ${bmiNum>=23?'<div class="risk-item"><span>🎯</span><span>Target Weight: <strong>'+(27.5*(h/100)**2).toFixed(1)+'kg</strong> (BMI 27.5)</span></div>':''}
      <div class="risk-item"><span>💡</span><span>Even <strong>5% weight loss</strong> reduces diabetes risk by 58%</span></div>
    </div>`;
  document.getElementById('bmiResult').style.display='block';
  document.getElementById('bmiResult').previousElementSibling&&(document.getElementById('bmiResult').previousElementSibling.style.display='none');
};

// ── TIPS ──────────────────────────────────────────────
document.getElementById('tipsGrid').innerHTML=TIPS.map(t=>`
  <div class="tip-card">
    <div class="tip-icon">${t.icon}</div>
    <div class="tip-title">${t.title}</div>
    <div class="tip-text">${t.text}</div>
  </div>`).join('');
let todIdx=0;
function showTOD(){document.getElementById('todText').textContent=TOD_TIPS[todIdx];}
document.getElementById('nextTip').onclick=()=>{todIdx=(todIdx+1)%TOD_TIPS.length;showTOD();};
showTOD();

// ── RECIPES ───────────────────────────────────────────
document.getElementById('recipeGrid').innerHTML=RECIPES.map(r=>`
  <div class="recipe-card" onclick="openRecipe(${r.id})">
    <div class="recipe-img">${r.emoji}</div>
    <div class="recipe-body">
      <div class="recipe-name">${r.name} <span style="font-family:'Kalam';font-size:.8rem;color:var(--text2)">${r.hindi}</span></div>
      <div class="recipe-tags">${r.tags.map(t=>`<span class="rtag">${t}</span>`).join('')}</div>
      <div style="font-size:.82rem;color:var(--text2);margin-top:.3rem">⏱️ ${r.time} &nbsp;|&nbsp; 👥 ${r.serves} servings</div>
      <div style="font-size:.82rem;color:var(--text2);margin-top:.3rem">${r.desc.substring(0,80)}...</div>
    </div>
  </div>`).join('');

function openRecipe(id){
  const r=RECIPES.find(x=>x.id===id);if(!r)return;
  document.getElementById('recipeModalContent').innerHTML=`
    <div style="text-align:center;font-size:4rem;margin-bottom:.5rem">${r.emoji}</div>
    <div class="modal-title">${r.name}</div>
    <div class="modal-hindi">${r.hindi}</div>
    <div class="modal-gi" style="margin-bottom:1rem">
      <span class="modal-badge green">GI ≈ ${r.gi}</span>
      <span class="modal-badge" style="background:var(--brown)">⏱️ ${r.time}</span>
      <span class="modal-badge" style="background:var(--brown)">👥 ${r.serves} servings</span>
    </div>
    <p style="font-size:.9rem;color:var(--text2);margin-bottom:1rem">${r.desc}</p>
    <div class="modal-section"><h4>🛒 Ingredients</h4><ul class="modal-list">${r.ingredients.map(i=>`<li>${i}</li>`).join('')}</ul></div>
    <div class="modal-section"><h4>👩‍🍳 Steps</h4><ol style="padding-left:1.2rem">${r.steps.map(s=>`<li style="font-size:.88rem;color:var(--text2);padding:.2rem 0">${s}</li>`).join('')}</ol></div>
    <div style="background:#e8f5e9;border-radius:10px;padding:.8rem;margin-top:.8rem">💡 <strong>Tip:</strong> ${r.tip}</div>`;
  document.getElementById('recipeModal').classList.add('open');
}
document.getElementById('recipeModalClose').onclick=()=>document.getElementById('recipeModal').classList.remove('open');
document.getElementById('recipeModal').onclick=e=>{if(e.target===document.getElementById('recipeModal'))document.getElementById('recipeModal').classList.remove('open');};

// ── MYTHS ─────────────────────────────────────────────
document.getElementById('mythsGrid').innerHTML=MYTHS.map(m=>`
  <div class="myth-card">
    <div class="myth-hdr myth">❌ MYTH: ${m.myth}</div>
    <div class="myth-hdr fact">✅ FACT</div>
    <div class="myth-body">${m.fact}</div>
  </div>`).join('');

// ── STRIP DUPLICATE for seamless scroll ───────────────
const st=document.querySelector('.strip-track');
st.innerHTML+=st.innerHTML;
