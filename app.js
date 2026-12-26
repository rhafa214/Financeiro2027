const DB_KEY = "planner-familiar-v1";
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const localISO = (d=new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const today = localISO();
let selectedMonth = today.slice(0,7);
let state = loadState();

function blankState(){return {familyName:"Nossa família",memberName:"Você",movements:[],bills:[],billTemplates:[],monthlyPlans:{},goals:[],receipts:[]}}
function loadState(){try{const saved=JSON.parse(localStorage.getItem(DB_KEY)||"{}");return {...blankState(),...saved,billTemplates:saved.billTemplates||[],monthlyPlans:saved.monthlyPlans||{}}}catch{return blankState()}}
function saveState(){localStorage.setItem(DB_KEY,JSON.stringify(state));render();$("#syncText").textContent="Salvo neste dispositivo";$("#syncDetail").textContent="Aguardando sincronização na nuvem";}
function money(v){return Number(v||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
function dateBR(v){if(!v)return "";return new Date(v+"T12:00:00").toLocaleDateString("pt-BR")}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function showView(name){$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));$$(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===name));const titles={inicio:"",movimentacoes:"Movimentações",contas:"Contas e compromissos",mercado:"Mercado inteligente",metas:"Metas e projetos",agenda:"Agenda familiar",chat:"Chat financeiro",configuracoes:"Configurações"};$("#pageTitle").textContent=titles[name]||"Planner Familiar";if(name==="inicio")updateGreeting();window.scrollTo({top:0,behavior:"smooth"})}
$(".nav-item[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
const mobileMenuToggle=$("#mobileMenuToggle");
const mobileMenuBackdrop=$("#mobileMenuBackdrop");
function closeMobileMenu(){
  document.body.classList.remove("mobile-menu-open");
  if(mobileMenuToggle){mobileMenuToggle.setAttribute("aria-expanded","false");mobileMenuToggle.setAttribute("aria-label","Abrir menu");mobileMenuToggle.textContent="☰"}
}
function openMobileMenu(){
  document.body.classList.add("mobile-menu-open");
  if(mobileMenuToggle){mobileMenuToggle.setAttribute("aria-expanded","true");mobileMenuToggle.setAttribute("aria-label","Fechar menu");mobileMenuToggle.textContent="×"}
}
if(mobileMenuToggle) mobileMenuToggle.addEventListener("click",()=>document.body.classList.contains("mobile-menu-open")?closeMobileMenu():openMobileMenu());
if(mobileMenuBackdrop) mobileMenuBackdrop.addEventListener("click",closeMobileMenu);
$( ".sidebar .nav-item[data-view]" ).forEach(b=>b.addEventListener("click",closeMobileMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMobileMenu()});
window.addEventListener("resize",()=>{if(window.innerWidth>680)closeMobileMenu()});
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
function openDialog(id){const d=$("#"+id);d.showModal()}
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
$("#quickAdd").onclick=$("#addMovement").onclick=()=>{const f=$("#movementForm");f.reset();f.elements.date.value=today;f.elements.member.value=state.memberName;openDialog("movementDialog")};
$("#addBill").onclick=$("#quickAddBill").onclick=()=>{const f=$("#billForm");f.reset();f.elements.member.value=state.memberName;f.elements.due.value=`${selectedMonth}-${String(Math.min(new Date().getDate(),28)).padStart(2,"0")}`;openDialog("billDialog")};
$("#editIncomePlan").onclick=()=>{const f=$("#incomePlanForm"),plan=state.monthlyPlans[selectedMonth]||{};f.reset();f.elements.month.value=selectedMonth;f.elements.amount.value=plan.amount??"";f.elements.date.value=plan.date||"";f.elements.note.value=plan.note||"";openDialog("incomePlanDialog")};
$("#incomePlanForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));const previous=state.monthlyPlans[d.month]||{};state.monthlyPlans[d.month]={...previous,amount:Number(d.amount),date:d.date,note:d.note||""};selectedMonth=d.month;saveState();e.currentTarget.closest("dialog").close();toast("Previsão de salário salva!")});
$("#markIncomeReceived").onclick=()=>{const plan=state.monthlyPlans[selectedMonth];if(!plan?.amount){toast("Primeiro informe o valor do salário previsto.");return}plan.received=!plan.received;saveState();toast(plan.received?"Salário marcado como recebido!":"Recebimento voltou para previsto.")};
$("#addGoal").onclick=()=>{const f=$("#goalForm");f.reset();f.elements.saved.value=0;f.elements.member.value=state.memberName;openDialog("goalDialog")};
$("#movementForm").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;const d=Object.fromEntries(new FormData(f));state.movements.unshift({id:crypto.randomUUID(),...d,amount:Number(d.amount),createdAt:new Date().toISOString()});saveState();f.closest("dialog").close();toast("Lançamento salvo neste dispositivo.")});
$("#billForm").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;const d=Object.fromEntries(new FormData(f));const dueMonth=d.due.slice(0,7);const template={id:crypto.randomUUID(),name:d.name,amount:Number(d.amount),dueDay:Number(d.due.slice(8,10)),startMonth:dueMonth,member:d.member,kind:d.kind||"fixed",recurrence:d.recurrence||"once",installmentCurrent:Number(d.installmentCurrent||1),installmentTotal:Number(d.installmentTotal||0)};if(template.kind==="installment"&&!template.installmentTotal){toast("Informe o total de parcelas.");return}if(template.recurrence==="monthly"){state.billTemplates.push(template);ensureMonthBills(dueMonth)}else{state.bills.push({...template,id:crypto.randomUUID(),templateId:null,month:dueMonth,due:d.due,paid:false,installmentNumber:template.installmentCurrent})}selectedMonth=dueMonth;saveState();f.closest("dialog").close();toast("Compromisso adicionado ao mês!")});
$("#goalForm").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;const d=Object.fromEntries(new FormData(f));state.goals.push({id:crypto.randomUUID(),...d,target:Number(d.target),saved:Number(d.saved)});saveState();f.closest("dialog").close();toast("Meta criada.")});
function monthLabel(month){const [y,m]=month.split("-").map(Number);return new Date(y,m-1,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}
function monthDiff(a,b){const [ay,am]=a.split("-").map(Number),[by,bm]=b.split("-").map(Number);return (by-ay)*12+bm-am}
function ensureMonthBills(month){
  state.billTemplates.forEach(t=>{const diff=monthDiff(t.startMonth,month);if(diff<0)return;if(t.kind==="installment"&&t.installmentTotal&&t.installmentCurrent+diff>t.installmentTotal)return;
    const id=`${t.id}-${month}`;if(state.bills.some(b=>b.id===id))return;
    const day=Math.min(t.dueDay,new Date(Number(month.slice(0,4)),Number(month.slice(5,7)),0).getDate());
    state.bills.push({id,templateId:t.id,name:t.name,amount:t.amount,member:t.member,kind:t.kind,month,due:`${month}-${String(day).padStart(2,"0")}`,paid:false,installmentNumber:t.kind==="installment"?t.installmentCurrent+diff:null,installmentTotal:t.installmentTotal||null,recurring:true});
  });
}
function render(){
  ensureMonthBills(selectedMonth);
  const ms=state.movements.filter(m=>m.date?.startsWith(selectedMonth));const income=ms.filter(m=>m.type==="receita").reduce((a,m)=>a+m.amount,0);const expense=ms.filter(m=>m.type==="despesa").reduce((a,m)=>a+m.amount,0);
  $("#incomeValue").textContent=money(income);$("#expenseValue").textContent=money(expense);$("#balanceValue").textContent=money(income-expense);$("#countValue").textContent=ms.length;
  $("#familyNameSide").textContent=$("#familyNameCard").textContent=state.familyName;$("#familyNameInput").value=state.familyName;$("#memberNameInput").value=state.memberName;$("#currentMember").textContent=state.memberName;$("#movementMember").value=$("#billMember").value=$("#goalMember").value=state.memberName;
  const plan=state.monthlyPlans[selectedMonth]||{};const monthBills=state.bills.filter(b=>(b.month||b.due?.slice(0,7))===selectedMonth);const total=monthBills.reduce((a,b)=>a+b.amount,0),paid=monthBills.filter(b=>b.paid).reduce((a,b)=>a+b.amount,0),pending=total-paid;const projected=Number(plan.amount||0)-total;const pct=plan.amount?Math.min(100,total/plan.amount*100):0;
  $("#planMonthTitle").textContent=`Planejamento de ${monthLabel(selectedMonth)}`;$("#plannedIncomeValue").textContent=money(plan.amount||0);$("#plannedIncomeDate").textContent=plan.received?`✅ Recebido${plan.date?` em ${dateBR(plan.date)}`:""}`:plan.date?`Previsto para ${dateBR(plan.date)}`:"Data de recebimento não definida";$("#markIncomeReceived").textContent=plan.received?"↶ Voltar para previsto":"✓ Marcar recebido";$("#projectedRemainder").textContent=money(projected);$("#plannedBillsValue").textContent=money(total);$("#planBillsCaption").textContent=monthBills.length?`${monthBills.length} compromisso(s) previsto(s)`:"Cadastre suas contas para calcular";$("#commitmentBar").style.width=`${pct}%`;$("#commitmentCaption").textContent=plan.amount?`${pct.toFixed(0)}% do salário previsto já está comprometido.`:"Adicione o salário previsto para acompanhar o comprometimento.";
  $("#billsMonth").value=selectedMonth;$("#monthBillsTotal").textContent=money(total);$("#monthBillsPaid").textContent=money(paid);$("#monthBillsPending").textContent=money(pending);
  const recent=state.movements.slice(0,5);$("#recentList").innerHTML=recent.length?recent.map(m=>movementHTML(m)).join(""):empty("🧾","Nenhuma movimentação ainda","Quando alguém da família registrar algo, aparecerá aqui.");
  const q=$("#movementSearch")?.value||"";const typ=$("#typeFilter")?.value||"todos";const filtered=state.movements.filter(m=>(typ==="todos"||m.type===typ)&&(`${m.description} ${m.category}`).toLowerCase().includes(q.toLowerCase()));$("#movementList").innerHTML=filtered.length?filtered.map(m=>movementHTML(m,true)).join(""):empty("🧾","Nada encontrado","Adicione um lançamento ou ajuste a busca.");
  $("#billList").innerHTML=monthBills.length?monthBills.sort((a,b)=>a.due.localeCompare(b.due)).map(b=>{const last=b.kind==="installment"&&b.installmentTotal&&b.installmentTotal-b.installmentNumber<=2;const cls=b.paid?"is-paid":last?"kind-last":`kind-${b.kind||"fixed"}`;const kind=b.kind==="installment"?`Parcela ${b.installmentNumber}/${b.installmentTotal||"?"}`:b.kind==="variable"?"Variável":"Fixa";return `<div class="bill-row ${cls}"><div class="movement-icon">${b.kind==="installment"?"🧾":b.kind==="variable"?"💡":"📅"}</div><div class="movement-main"><strong>${esc(b.name)}</strong><div class="bill-meta"><span class="bill-tag">${kind}</span><span class="bill-status">Vence ${dateBR(b.due)} · ${b.paid?"Pago":"Pendente"}</span></div><small>Registrado por ${esc(b.member||"Você")}${b.recurring?" · Repete todo mês":""}</small></div><strong class="movement-amount">${money(b.amount)}</strong>${b.kind==="variable"?`<button class="text-button" data-edit-bill="${b.id}">Ajustar</button>`:""}<button class="text-button" data-paid="${b.id}">${b.paid?"Desfazer":"Marcar pago"}</button></div>`}).join(""):empty("📅","Nenhuma conta neste mês","Adicione aluguel, energia, internet ou outros compromissos.");
  $("#goalList").innerHTML=state.goals.length?state.goals.map(g=>{let p=g.target?Math.min(100,g.saved/g.target*100):0;return `<article class="goal-card"><h3>🌱 ${esc(g.name)}</h3><div class="goal-meta"><span>${money(g.saved)} guardados</span><span>${p.toFixed(0)}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div><div class="goal-meta"><span>Meta: ${money(g.target)}</span><span>Por ${esc(g.member)}</span></div></article>`}).join(""):empty("🌱","Vamos plantar nossos primeiros planos?","Crie uma meta para começar.");
  $("#receiptList").innerHTML=state.receipts.length?state.receipts.map(r=>`<div class="receipt-row"><div class="movement-icon">🧾</div><div class="movement-main"><strong>${esc(r.name)}</strong><small>${dateBR(r.date)} · ${esc(r.status)}</small></div></div>`).join(""):empty("🛍️","Nenhuma nota adicionada","Suas compras aparecerão aqui.");
}
function movementHTML(m,actions=false){return `<div class="movement-row"><div class="movement-icon">${m.type==="receita"?"↗":"↙"}</div><div class="movement-main"><strong>${esc(m.description)}</strong><small>${esc(m.category)} · ${dateBR(m.date)} · ${esc(m.member)}</small></div><strong class="movement-amount ${m.type==="receita"?"positive":"negative"}">${m.type==="receita"?"+":"−"} ${money(m.amount)}</strong>${actions?`<button class="text-button" data-delete="${m.id}" title="Excluir">Excluir</button>`:""}</div>`}
function empty(icon,title,desc){return `<div class="empty-state"><span>${icon}</span><strong>${title}</strong><p>${desc}</p></div>`}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#movementSearch").addEventListener("input",render);$("#typeFilter").addEventListener("change",render);
$("#movementList").addEventListener("click",e=>{const b=e.target.closest("[data-delete]");if(!b)return;if(confirm("Excluir este lançamento?")){state.movements=state.movements.filter(m=>m.id!==b.dataset.delete);saveState();toast("Lançamento excluído.")}});
$("#billList").addEventListener("click",e=>{const edit=e.target.closest("[data-edit-bill]");if(edit){const bill=state.bills.find(x=>x.id===edit.dataset.editBill);if(!bill)return;const value=prompt(`Ajustar valor de ${bill.name}:`,String(bill.amount).replace(".",","));if(value===null)return;const amount=Number(value.replace(/\./g,"").replace(",","."));if(!Number.isFinite(amount)||amount<0){toast("Digite um valor válido.");return}bill.amount=amount;saveState();toast("Valor atualizado para este mês.");return}const b=e.target.closest("[data-paid]");if(!b)return;const bill=state.bills.find(x=>x.id===b.dataset.paid);if(bill){bill.paid=!bill.paid;saveState();toast(bill.paid?"Conta marcada como paga!":"Pagamento desfeito.")}});
$("#billsMonth").addEventListener("change",e=>{if(e.target.value){selectedMonth=e.target.value;saveState()}});
$("#previousMonth").onclick=()=>{const [y,m]=selectedMonth.split("-").map(Number);selectedMonth=new Date(y,m-2,1).toISOString().slice(0,7);saveState()};
$("#nextMonth").onclick=()=>{const [y,m]=selectedMonth.split("-").map(Number);selectedMonth=new Date(y,m,1).toISOString().slice(0,7);saveState()};
$("#saveFamily").onclick=()=>{state.familyName=$("#familyNameInput").value.trim()||"Nossa família";state.memberName=$("#memberNameInput").value.trim()||"Você";saveState();toast("Informações da família salvas.")};
$("#receiptFile").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;state.receipts.unshift({id:crypto.randomUUID(),name:file.name,date:today,status:"Aguardando leitura por IA",size:file.size});saveState();$("#receiptStatus").textContent=`${file.name} foi adicionado à fila local. A análise por IA será ativada quando conectarmos o serviço.`;toast("Arquivo adicionado à fila local.")});
$("#exportData").onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="backup-planner-familiar.json";a.click();URL.revokeObjectURL(a.href);toast("Backup exportado.")};
$("#importData").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!data||!Array.isArray(data.movements)||!Array.isArray(data.bills)||!Array.isArray(data.goals))throw Error();if(!confirm("Importar este backup e substituir os dados atuais deste navegador?"))return;state={...blankState(),...data};saveState();toast("Backup importado.")}catch{toast("Não foi possível importar. Verifique o arquivo.")}e.target.value=""});
$("#clearData").onclick=()=>{if(!confirm("Isso apagará os dados salvos neste navegador. Exporte um backup antes. Continuar?"))return;state=blankState();saveState();toast("Dados locais apagados.")};
$("#chatForm").addEventListener("submit",e=>e.preventDefault());
function updateGreeting(){const h=new Date().getHours();$("#pageTitle").textContent=(h>=5&&h<12?"Bom dia":h>=12&&h<18?"Boa tarde":"Boa noite")+"! ☀️"}
updateGreeting();setInterval(()=>{if($("#view-inicio").classList.contains("active"))updateGreeting()},60000);
$("#todayLabel").textContent=new Intl.DateTimeFormat("pt-BR",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date()).toUpperCase();
function connection(){const on=navigator.onLine;$("#connectionPill").textContent=on?"● Conectado":"● Offline";$("#syncDot").style.background=on?"#8aaf8d":"#d9a75d";if(!on){$("#syncText").textContent="Trabalhando offline";$("#syncDetail").textContent="Dados salvos neste dispositivo"}}window.addEventListener("online",connection);window.addEventListener("offline",connection);
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
render();connection();
