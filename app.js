const DB_KEY = "planner-familiar-v1";
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const localISO = (d=new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const today = localISO();

function blankState(){return {familyName:"Nossa família",memberName:"Você",defaultMonth:"2027-01",movements:[],bills:[],billTemplates:[],monthlyPlans:{},goals:[],acquisitions:[],receipts:[],marketPurchases:[],shoppingList:[],events:[],funds:[]}}
function seededState(){
  const monthlyPlans={};
  for(let month=1;month<=12;month++){
    const key=`2027-${String(month).padStart(2,"0")}`;
    monthlyPlans[key]=month===1
      ? {amount:8530.06,baseSalary:5985,vacationThird:2545.06,date:"2027-01-08",note:"Entrada prevista para 08/01/2027: salário líquido de R$ 5.985,00 + 1/3 de férias de R$ 2.545,06. Total previsto: R$ 8.530,06. Não inclui renda de afiliados pendente nem valores extras não confirmados."}
      : {amount:5897.10,date:"",note:"Salário líquido regular usado como base de planejamento. Costuma cair no 5º dia útil, geralmente entre os dias 5 e 10. Referências mensais: mercado R$ 1.500–1.700 (janeiro planejado em R$ 1.600); combustível R$ 150–200; ração dos cães R$ 150–200; energia variável (dez/26: R$ 227,16); água variável, sem juros por atraso; internet R$ 99 até dia 15 (R$ 130 após); depilação a laser da Na R$ 120 e dois cortes de cabelo de R$ 60 (R$ 120 no mês). Lazer sem valor fixo por enquanto. Valores extras mencionados anteriormente (cerca de R$ 3 mil em abril e R$ 2 mil em dezembro) não foram incluídos como receita até confirmação. Afiliados: cerca de R$ 200 pendentes, não contar como renda fixa."};
  }
  return {
    ...blankState(),
    monthlyBufferByMonth:{"2027-01":880},
    familyName:"Nossa família",
    memberName:"Você",
    defaultMonth:"2027-01",
    monthlyPlans,
    billTemplates:[
      {id:"seed-rent-jan-may",name:"Aluguel",amount:1500,dueDay:null,startMonth:"2027-01",endMonth:"2027-05",member:"Família",kind:"fixed",recurrence:"monthly",installmentCurrent:1,installmentTotal:0},
      {id:"seed-rent-jun-on",name:"Aluguel",amount:1570,dueDay:null,startMonth:"2027-06",member:"Família",kind:"fixed",recurrence:"monthly",installmentCurrent:1,installmentTotal:0},
      {id:"seed-car-finance",name:"Financiamento do Corsa",amount:537.41,dueDay:8,startMonth:"2027-01",member:"Família",kind:"fixed",recurrence:"monthly",installmentCurrent:1,installmentTotal:0},
      {id:"seed-lawyer",name:"Advogado — parcela",amount:270,dueDay:null,startMonth:"2027-01",member:"Família",kind:"installment",recurrence:"monthly",installmentCurrent:1,installmentTotal:6},
      {id:"seed-internet",name:"Internet (R$ 99 até dia 15; R$ 130 após)",amount:99,dueDay:15,startMonth:"2027-01",member:"Família",kind:"fixed",recurrence:"monthly",installmentCurrent:1,installmentTotal:0},
      {id:"seed-energy",name:"Energia — estimativa baseada em dez/26",amount:227.16,dueDay:null,startMonth:"2027-01",member:"Família",kind:"variable",recurrence:"monthly",installmentCurrent:1,installmentTotal:0},
      {id:"seed-water",name:"Água — valor variável",amount:0,dueDay:null,startMonth:"2027-01",member:"Família",kind:"variable",recurrence:"monthly",installmentCurrent:1,installmentTotal:0},
      {id:"seed-dog-food",name:"Ração dos cães — previsão R$ 150 a R$ 200",amount:175,dueDay:null,startMonth:"2027-01",member:"Família",kind:"variable",recurrence:"monthly",installmentCurrent:1,installmentTotal:0},
      {id:"seed-laser",name:"Depilação a laser da Na",amount:120,dueDay:null,startMonth:"2027-01",member:"Família",kind:"fixed",recurrence:"monthly",installmentCurrent:1,installmentTotal:0},
      {id:"seed-haircut",name:"Cortes de cabelo — 2 no mês",amount:120,dueDay:null,startMonth:"2027-01",member:"Família",kind:"variable",recurrence:"monthly",installmentCurrent:1,installmentTotal:0},
      {id:"seed-market-jan",name:"Mercado — previsão de janeiro",amount:1600,dueDay:null,startMonth:"2027-01",endMonth:"2027-01",member:"Família",kind:"variable",recurrence:"once",installmentCurrent:1,installmentTotal:0},
      {id:"seed-backpack-cecilia",name:"Mochila da Cecília",amount:240,dueDay:null,startMonth:"2027-01",endMonth:"2027-01",member:"Família",kind:"variable",recurrence:"once",installmentCurrent:1,installmentTotal:0},
      {id:"seed-gift-lucas-emanuel",name:"Presente do Lucas Emanuel",amount:50,dueDay:null,startMonth:"2027-01",endMonth:"2027-01",member:"Família",kind:"variable",recurrence:"once",installmentCurrent:1,installmentTotal:0},
      {id:"seed-fuel-jan-bill",name:"Combustível — janeiro",amount:150,dueDay:null,startMonth:"2027-01",endMonth:"2027-01",member:"Família",kind:"variable",recurrence:"once",installmentCurrent:1,installmentTotal:0},
      {id:"seed-perfume-jan",name:"Perfume — presente da esposa",amount:140,dueDay:null,startMonth:"2027-01",endMonth:"2027-01",member:"Família",kind:"variable",recurrence:"once",installmentCurrent:1,installmentTotal:0},
      {id:"seed-gift-maria-feb",name:"Presente de aniversário da Maria",amount:0,dueDay:null,startMonth:"2027-02",endMonth:"2027-02",member:"Família",kind:"variable",recurrence:"once",installmentCurrent:1,installmentTotal:0}
    ],
    goals:[
      {id:"seed-goal-car",name:"Kit de comando do Corsa",target:1700,saved:0,member:"Família",theme:"car",icon:"🚗",description:"Manutenção importante do Corsa para deixar o carro confiável antes das próximas viagens.",checklist:[{name:"Pesquisar peças e mão de obra",status:"Pendente",cost:"A cotar"},{name:"Comprar o kit de comando",status:"Pendente",cost:"A cotar"},{name:"Agendar instalação",status:"Pendente",cost:"Incluso no orçamento"}]},
      {id:"seed-goal-nordeste",name:"Recife — casamento + aniversário do Isaac",target:4000,saved:0,member:"Família",theme:"trip",icon:"✈️",description:"Viagem em família para Recife, Pernambuco, para o casamento em 21 de agosto de 2027 e para celebrar o aniversário do Isaac. Planejamento inicial para quatro pessoas.",note:"Meta inicial de R$ 4.000 para a viagem de quatro pessoas. É um objetivo de economia, não uma cotação fechada; revisar após confirmar passagens, hospedagem e duração da viagem.",checklist:[{name:"Passagens aéreas — 4 pessoas",status:"Pendente",cost:"A cotar"},{name:"Hospedagem em Recife",status:"Pendente",cost:"A cotar"},{name:"Alimentação da família",status:"Pendente",cost:"A estimar"},{name:"Transporte local",status:"Pendente",cost:"A estimar"},{name:"Casamento — 21/08/2027",status:"Pendente",cost:"Data confirmada"},{name:"Aniversário do Isaac",status:"Pendente",cost:"A planejar"}]},
      {id:"seed-goal-aparecida",name:"Aparecida + Ubatuba — dezembro/2027",target:4250,saved:0,member:"Família",theme:"trip",icon:"⛪",description:"Viagem em família prevista para dezembro. Inclui os ingressos do retiro/evento em Aparecida e um passeio de um dia em Ubatuba. A ideia é voltar no fim da tarde, mas o descanso e o cansaço da família serão considerados na hora.",checklist:[{name:"Ingressos do retiro/evento (família)",cost:"R$ 400",status:"Pendente"},{name:"Airbnb em Aparecida",cost:"R$ 300–500",status:"Pendente"},{name:"Combustível da viagem + Ubatuba",cost:"R$ 550–600",status:"Pendente"},{name:"Alimentação",cost:"R$ 750–1.000",status:"Pendente"},{name:"Hospedagem para descanso no retorno",cost:"R$ 250–350",status:"Pendente"},{name:"Ubatuba — pernoite somente se necessário",cost:"R$ 180–300",status:"Plano B"},{name:"Revisão do carro",cost:"R$ 500–800",status:"Pendente"},{name:"Reserva para imprevistos",cost:"R$ 300",status:"Pendente"}]},
      {id:"seed-goal-cecilia",name:"Aniversário da Cecília",target:0,saved:0,member:"Família",theme:"birthday",icon:"🎂",description:"Organizar o aniversário da Cecília com alimentação, decoração, pula-pula, mesas, cadeiras, bolo e doces. Parte dos itens ainda depende de confirmação e possíveis presentes.",checklist:[{name:"Alimentação",cost:"A definir",status:"Pendente"},{name:"Decoração",cost:"R$ 500 e pouco",status:"Pendente"},{name:"Pula-pula",cost:"R$ 150",status:"Pendente"},{name:"Mesas, cadeiras e toalhas",cost:"A confirmar",status:"Pendente"},{name:"Bolo e doces",cost:"A confirmar",status:"Pendente"}]},
      {id:"seed-goal-christmas",name:"Natal 2027 — presentes e confraternização",target:0,saved:0,member:"Família",theme:"christmas",icon:"🎄",description:"Guardar aos poucos para os presentes das crianças, churrasco e confraternização em família.",checklist:[{name:"Presentes das crianças",cost:"A definir",status:"Pendente"},{name:"Churrasco",cost:"A definir",status:"Pendente"},{name:"Confraternização",cost:"A definir",status:"Pendente"}]},
      {id:"seed-goal-reserve",name:"Reserva para imprevistos",target:0,saved:0,member:"Família",theme:"reserve",icon:"🛟",description:"Uma reserva para lidar com imprevistos sem precisar pedir dinheiro emprestado.",checklist:[{name:"Definir valor inicial",cost:"A definir",status:"Pendente"}]},
      {id:"seed-goal-work",name:"Materiais de trabalho — fevereiro",target:0,saved:0,member:"Família",note:"Canetas, giz, piloto para lousa, síntese e recargas. Definir orçamento e repor quando acabar."}
    ],
    funds:[
      {id:"seed-fund-cecilia-own",name:"Aniversário da Cecília",target:1000,saved:0,account:"A definir",status:"Planejada",kind:"savings",theme:"birthday",icon:"🎂",description:"Nossa parte da festa: guardar R$ 1.000 para ajudar a pagar decoração, pula-pula, bolo, doces e o que faltar. Os R$ 300 de ajuda ficam separados e não entram nesta caixinha.",note:"Meta própria de R$ 1.000. Além dela, há R$ 300 de ajuda de terceiros para a alimentação.",monthlyDestinations:{"2027-01":1000}},
      {id:"seed-fund-wardrobe",name:"Guarda-roupa",target:0,saved:0,account:"A definir",status:"Planejada",kind:"savings",theme:"wardrobe",icon:"👕",description:"Caixinha para organizar a compra do guarda-roupa. Definiremos o orçamento quando pesquisarmos os modelos e preços.",note:"Valor da meta ainda precisa ser definido.",monthlyDestinations:{"2027-01":0}},
      {id:"seed-fund-car-kit",name:"Kit de comando do Corsa",target:1700,saved:0,account:"A definir",status:"Planejada",kind:"savings",theme:"car",icon:"🚗",description:"Guardar para comprar as peças e pagar a mão de obra do kit de comando, deixando o Corsa pronto e confiável antes das próximas viagens.",note:"Orçamento estimado: R$ 1.700.",monthlyDestinations:{"2027-01":400}},
      {id:"seed-fund-nordeste",name:"Recife — casamento + aniversário do Isaac",target:4000,saved:0,account:"A definir",status:"Planejada",kind:"savings",theme:"trip",icon:"✈️",description:"Meta de economia para a viagem da família de quatro pessoas a Recife, para o casamento de 21/08/2027 e a comemoração do aniversário do Isaac.",note:"Objetivo inicial de R$ 4.000; revisar quando tivermos cotações reais de passagens, hospedagem e alimentação.",monthlyDestinations:{"2027-01":150}},
      {id:"seed-fund-aparecida",name:"Viagem de Aparecida",target:4250,saved:0,account:"A definir",status:"Planejada",kind:"savings",theme:"aparecida",icon:"⛪",description:"Guardar aos poucos para a viagem em família de dezembro, incluindo Aparecida e o passeio planejado em Ubatuba.",note:"Meta de planejamento atual: R$ 4.250.",monthlyDestinations:{"2027-01":200}},
      {id:"seed-fund-christmas",name:"Natal 2027",target:0,saved:0,account:"A definir",status:"Planejada",kind:"savings",theme:"christmas",icon:"🎄",description:"Separar dinheiro ao longo do ano para presentes das crianças, churrasco e confraternização em família.",note:"Definiremos o orçamento e os aportes mês a mês.",monthlyDestinations:{"2027-01":106.49}},
      {id:"seed-fund-emergency-2027",name:"Reserva de segurança",target:1000,saved:0,account:"A definir",status:"Planejada",kind:"savings",theme:"reserve",icon:"🛟",description:"Manter pelo menos R$ 1.000 disponíveis para atravessar o fim do mês sem ficar zerado e sem precisar pedir dinheiro emprestado.",note:"Saldo mínimo inicial desejado: R$ 1.000.",monthlyDestinations:{"2027-01":0}},
      {id:"seed-fund-ces-birthday",name:"Aniversário da Cecília — ajuda de terceiros",target:300,saved:0,account:"A definir",status:"Aguardando ajuda de terceiros",source:"Ajuda de terceiros",deadline:"2027-01",note:"R$ 300 destinados ao aniversário; não contar como salário nem renda própria."}
    ],
    events:[
      {id:"seed-cecilia-birthday",title:"Festa de aniversário da Cecília",month:"2027-01",date:"2027-01-31",dateLabel:"31 de janeiro de 2027",details:"Planejar alimentação, decoração, pula-pula, mesas/cadeiras, bolo e doces. Decoração estimada em pouco mais de R$ 500; pula-pula R$ 150. Há R$ 300 de ajuda de terceiros, que deve ficar separado do dinheiro próprio. Demais custos e data exata ainda a confirmar.",type:"birthday"},
      {id:"seed-school",title:"Volta às aulas e material escolar",month:"2027-02",dateLabel:"Fevereiro de 2027 · confirmar calendário",details:"Prever material, mochila e despesas de início do ano letivo. Valores ainda não informados.",type:"family"},
      {id:"seed-maria-birthday",title:"Aniversário da Maria — presente",month:"2027-02",dateLabel:"Fevereiro de 2027 · dia a confirmar",details:"Separar dinheiro para comprar um presente para a afilhada Maria. Valor ainda a definir.",type:"birthday"},
      {id:"seed-work-materials",title:"Reposição de materiais de trabalho",month:"2027-02",dateLabel:"Fevereiro de 2027 · compras conforme necessidade",details:"Reservar dinheiro para canetas, giz, marcador/piloto para lousa, síntese e recargas. Manter uma pequena reserva para reposição quando os materiais acabarem; orçamento ainda a definir.",type:"family"},
      {id:"seed-isaac-birthday",title:"Aniversário do Isaac",month:"2027-08",dateLabel:"Agosto de 2027 · dia a confirmar",details:"Ideia de combinar a comemoração com a viagem para o casamento de um amigo no Nordeste.",type:"birthday"},
      {id:"seed-wedding-trip",title:"Casamento em Recife — viagem da família",month:"2027-08",date:"2027-08-21",dateLabel:"21 de agosto de 2027",details:"Casamento em Recife, Pernambuco, no dia 21/08/2027. Planejamento inicial para quatro pessoas, combinado com a comemoração do aniversário do Isaac. Meta de economia inicial: R$ 4.000.",type:"trip",approximate:false},
      {id:"seed-aparecida-trip",title:"Viagem a Aparecida",month:"2027-12",dateLabel:"10 a 12/12/2027",details:"Viagem em família de 10 a 12/12/2027. Inclui os ingressos do retiro/evento e um passeio de um dia em Ubatuba. Considerar o dia 13/12 para retorno/descanso; a volta de Ubatuba será no fim da tarde se o cansaço permitir.",type:"trip"},
      {id:"seed-christmas",title:"Natal em família",month:"2027-12",dateLabel:"Dezembro de 2027",details:"Guardar aos poucos para presentes das crianças, churrasco e confraternização.",type:"family"}
    ]
  };
}
function applyPlannerDefaults(target){
  if(!target)return false;
  let changed=false;
  // Normaliza coleções antes das migrações para evitar falhas em documentos antigos/incompletos do Firestore.
  for(const key of ["billTemplates","goals","acquisitions","funds","events"]){
    if(!Array.isArray(target[key]))target[key]=[];
  }
  if(!target.monthlyPlans || typeof target.monthlyPlans!=="object")target.monthlyPlans={};
  const defaults=seededState();
  // Financiamento do Corsa: janeiro/2027 passa a ser a parcela 15 de 36.
  const carFinance=target.billTemplates.find(x=>x.id==="seed-car-finance");
  if(carFinance){
    if(carFinance.kind!=="installment"||carFinance.installmentCurrent!==15||carFinance.installmentTotal!==36){carFinance.kind="installment";carFinance.installmentCurrent=15;carFinance.installmentTotal=36;changed=true;}
    for(const bill of target.bills||[]){
      if(bill.templateId==="seed-car-finance"||bill.id?.startsWith("seed-car-finance-")){
        const month=bill.month||bill.due?.slice(0,7),number=month?15+monthDiff("2027-01",month):15;
        if(bill.kind!=="installment"||bill.installmentNumber!==number||bill.installmentTotal!==36){bill.kind="installment";bill.installmentNumber=number;bill.installmentTotal=36;changed=true;}
      }
    }
  }
  // Janeiro/2027 inclui a parcela de dezembro em atraso + a parcela regular: R$ 240.
  // A partir de fevereiro, o compromisso recorrente volta a R$ 120.
  const laser=target.billTemplates?.find(x=>x.id==="seed-laser");
  if(laser && laser.name!=="Depilação a laser da Na"){laser.name="Depilação a laser da Na";changed=true}
  if(laser && laser.amount!==120){laser.amount=120;changed=true}
  const januaryLaser=target.bills?.find(x=>x.id==="seed-laser-2027-01");
  if(januaryLaser && Number(januaryLaser.amount)===120){januaryLaser.amount=240;januaryLaser.note="Valor excepcional: dezembro/2026 em atraso + janeiro/2027." ;changed=true}
  if(!target.monthlyBufferByMonth || typeof target.monthlyBufferByMonth!=="object")target.monthlyBufferByMonth={};
  if(target.monthlyBufferByMonth["2027-01"]===undefined || Number(target.monthlyBufferByMonth["2027-01"])===1000){target.monthlyBufferByMonth["2027-01"]=880;changed=true}
  // Atualiza a meta de Aparecida sem alterar o valor já guardado pela família.
  const aparecida=target.goals?.find(x=>x.id==="seed-goal-aparecida");
  if(aparecida){const note="Meta de planejamento: orçamento estimado entre R$ 3.230 e R$ 4.250, sem incluir o kit de comando do Corsa (meta separada). Inclui passeio de um dia em Ubatuba, com retorno no fim da tarde se o cansaço permitir. Datas dependem do calendário de trabalho. Não há depósito mensal fixo: definir mês a mês conforme o orçamento real e entradas extras confirmadas.";if(aparecida.name!=="Aparecida + Ubatuba — dezembro/2027"||aparecida.target!==4250||aparecida.note!==note){aparecida.name="Aparecida + Ubatuba — dezembro/2027";aparecida.target=4250;aparecida.note=note;changed=true}aparecida.theme="trip";aparecida.icon="⛪";aparecida.description="Viagem em família prevista para dezembro. Inclui os ingressos do retiro/evento em Aparecida e um passeio de um dia em Ubatuba. A ideia é voltar no fim da tarde, mas o descanso e o cansaço da família serão considerados na hora.";aparecida.checklist=aparecida.checklist||JSON.parse(JSON.stringify(defaults.goals.find(x=>x.id==="seed-goal-aparecida").checklist));}
  // Atualiza a viagem de agosto para Recife, preservando qualquer valor já guardado e etapas personalizadas.
  const recifeGoal=target.goals?.find(x=>x.id==="seed-goal-nordeste");
  if(recifeGoal){
    const recifeName="Recife — casamento + aniversário do Isaac";
    const recifeDescription="Viagem em família para Recife, Pernambuco, para o casamento em 21 de agosto de 2027 e para celebrar o aniversário do Isaac. Planejamento inicial para quatro pessoas.";
    const recifeNote="Meta inicial de R$ 4.000 para a viagem de quatro pessoas. É um objetivo de economia, não uma cotação fechada; revisar após confirmar passagens, hospedagem e duração da viagem.";
    if(recifeGoal.name!==recifeName||Number(recifeGoal.target)!==4000||recifeGoal.description!==recifeDescription||recifeGoal.note!==recifeNote){recifeGoal.name=recifeName;recifeGoal.target=4000;recifeGoal.description=recifeDescription;recifeGoal.note=recifeNote;recifeGoal.theme="trip";recifeGoal.icon="✈️";changed=true;}
    if(!Array.isArray(recifeGoal.checklist))recifeGoal.checklist=[];
    const recifeTasks=[{name:"Passagens aéreas — 4 pessoas",cost:"A cotar"},{name:"Hospedagem em Recife",cost:"A cotar"},{name:"Alimentação da família",cost:"A estimar"},{name:"Transporte local",cost:"A estimar"},{name:"Casamento — 21/08/2027",cost:"Data confirmada"},{name:"Aniversário do Isaac",cost:"A planejar"}];
    for(const task of recifeTasks)if(!recifeGoal.checklist.some(x=>x.name===task.name)){recifeGoal.checklist.push({...task,status:"Pendente"});changed=true;}
  }
  const recifeFund=target.funds?.find(x=>x.id==="seed-fund-nordeste");
  if(recifeFund){
    if(recifeFund.name!=="Recife — casamento + aniversário do Isaac"||Number(recifeFund.target)!==4000){recifeFund.name="Recife — casamento + aniversário do Isaac";recifeFund.target=4000;recifeFund.description="Meta de economia para a viagem da família de quatro pessoas a Recife, para o casamento de 21/08/2027 e a comemoração do aniversário do Isaac.";recifeFund.note="Objetivo inicial de R$ 4.000; revisar quando tivermos cotações reais de passagens, hospedagem e alimentação.";recifeFund.theme="trip";recifeFund.icon="✈️";changed=true;}
  }
  const recifeEvent=target.events?.find(x=>x.id==="seed-wedding-trip");
  if(recifeEvent){
    const details="Casamento em Recife, Pernambuco, no dia 21/08/2027. Planejamento inicial para quatro pessoas, combinado com a comemoração do aniversário do Isaac. Meta de economia inicial: R$ 4.000.";
    if(recifeEvent.title!=="Casamento em Recife — viagem da família"||recifeEvent.date!=="2027-08-21"||recifeEvent.dateLabel!=="21 de agosto de 2027"||recifeEvent.details!==details||recifeEvent.approximate!==false){recifeEvent.title="Casamento em Recife — viagem da família";recifeEvent.date="2027-08-21";recifeEvent.dateLabel="21 de agosto de 2027";recifeEvent.details=details;recifeEvent.type="trip";recifeEvent.approximate=false;changed=true;}
  }
  // Remove a meta antiga de Maria; o presente passa a ser compromisso variável de fevereiro.
  const mariaGoalsBefore=target.goals.length;
  target.goals=target.goals.filter(g=>g.id!=="seed-goal-maria");
  if(target.goals.length!==mariaGoalsBefore)changed=true;
  // Migra metas antigas para cards ilustrados e checklists sem alterar o valor já guardado.
  for(const g of target.goals||[]){const fresh=defaults.goals.find(x=>x.id===g.id);if(fresh){for(const key of ["theme","icon","description","checklist"]){if(g[key]===undefined&&fresh[key]!==undefined){g[key]=JSON.parse(JSON.stringify(fresh[key]));changed=true}}}}
  if(!(target.goals||[]).some(x=>x.id==="seed-goal-cecilia")){target.goals.push(JSON.parse(JSON.stringify(defaults.goals.find(x=>x.id==="seed-goal-cecilia"))));changed=true}
  // Aportes planejados de janeiro: os valores são orientações, não depósitos automáticos.
  const januaryDestinations={"seed-fund-cecilia-own":1000,"seed-fund-wardrobe":0,"seed-fund-car-kit":400,"seed-fund-nordeste":150,"seed-fund-aparecida":200,"seed-fund-christmas":106.49,"seed-fund-emergency-2027":0};
  for(const fund of target.funds){
    if(Object.prototype.hasOwnProperty.call(januaryDestinations,fund.id)){
      if(!fund.monthlyDestinations||fund.monthlyDestinations["2027-01"]!==januaryDestinations[fund.id]){
        fund.monthlyDestinations={...(fund.monthlyDestinations||{}),"2027-01":januaryDestinations[fund.id]};
        changed=true;
      }
    }
  }
  const ceciliaEvent=(target.events||[]).find(x=>x.id==="seed-cecilia-birthday");
  if(ceciliaEvent&&(!ceciliaEvent.date||ceciliaEvent.dateLabel==="Janeiro de 2027 · dia a confirmar")){ceciliaEvent.date="2027-01-31";ceciliaEvent.dateLabel="31 de janeiro de 2027";ceciliaEvent.title="Festa de aniversário da Cecília";changed=true}
  const mariaEvent=(target.events||[]).find(x=>x.id==="seed-maria-birthday");
  if(mariaEvent){if(mariaEvent.date!=="2027-02-15"||mariaEvent.title!=="Comprar presente para Maria"||mariaEvent.details!=="Lembrete: comprar o presente antes do aniversário da Maria, até 15/02."){mariaEvent.date="2027-02-15";mariaEvent.dateLabel="15 de fevereiro de 2027";mariaEvent.title="Comprar presente para Maria";mariaEvent.details="Lembrete: comprar o presente antes do aniversário da Maria, até 15/02.";changed=true}}
  const aparecidaEventSeed=(target.events||[]).find(x=>x.id==="seed-aparecida-trip");
  if(aparecidaEventSeed&&aparecidaEventSeed.date!=="2027-12-10"){aparecidaEventSeed.date="2027-12-10";aparecidaEventSeed.dateLabel="10 a 12 de dezembro de 2027";changed=true}
  const christmasEvent=(target.events||[]).find(x=>x.id==="seed-christmas");
  if(christmasEvent&&christmasEvent.date!=="2027-12-01"){christmasEvent.date="2027-12-01";christmasEvent.dateLabel="1º de dezembro de 2027";christmasEvent.title="Organizar o Natal em família";christmasEvent.details="Começar a organizar os preparativos do Natal.";changed=true}
  // Combustível é compromisso variável; ingressos do retiro pertencem à viagem de Aparecida.
  const aparecidaEvent=(target.events||[]).find(x=>x.id==="seed-aparecida-trip");
  if(aparecidaEvent){const details="Viagem em família de 10 a 12/12/2027. Inclui os ingressos do retiro/evento e um passeio de um dia em Ubatuba. Considerar o dia 13/12 para retorno/descanso; a volta de Ubatuba será no fim da tarde se o cansaço permitir.";if(aparecidaEvent.details!==details){aparecidaEvent.details=details;changed=true}}
  const obsoleteFunds=(target.funds||[]).filter(x=>["seed-fund-fuel-jan","seed-fund-nordeste-tickets"].includes(x.id)&&Number(x.saved||0)===0);
  if(obsoleteFunds.length){target.funds=target.funds.filter(x=>!obsoleteFunds.some(y=>y.id===x.id));changed=true}
  // Remove a antiga caixinha simbólica de R$ 10: a reserva será dimensionada mês a mês.
  const oldEmergency=(target.funds||[]).find(x=>x.id==="seed-fund-emergency");
  if(oldEmergency && Number(oldEmergency.saved||0)===0){target.funds=target.funds.filter(x=>x.id!=="seed-fund-emergency");changed=true}
  for(const key of ["billTemplates","goals","funds","events"]){
    if(!Array.isArray(target[key]))target[key]=[];
    const existing=new Set(target[key].map(x=>x.id));
    for(const item of defaults[key]||[])if(item.id!=="seed-goal-maria"&&!existing.has(item.id)){target[key].push(JSON.parse(JSON.stringify(item)));changed=true}
  }
  if(!target.monthlyPlans)target.monthlyPlans={};
  for(const [month,plan] of Object.entries(defaults.monthlyPlans||{})){
    if(!target.monthlyPlans[month]){target.monthlyPlans[month]=JSON.parse(JSON.stringify(plan));changed=true}
    else if(month!=="2027-01"&&((target.monthlyPlans[month].note||"").includes("corte de cabelo R$ 60")||(target.monthlyPlans[month].note||"").includes("depilação a laser da Ana"))){
      target.monthlyPlans[month].note=plan.note;changed=true;
    }
  }
  return changed;
}
window.applyPlannerDefaults=applyPlannerDefaults;
function loadState(){
  try{
    const raw=localStorage.getItem(DB_KEY);
    if(!raw)return seededState();
    const saved=JSON.parse(raw)||{};
    const hasContent=(saved.movements||[]).length||(saved.bills||[]).length||(saved.billTemplates||[]).length||Object.keys(saved.monthlyPlans||{}).length||(saved.goals||[]).length||(saved.acquisitions||[]).length||(saved.funds||[]).length||(saved.receipts||[]).length||(saved.marketPurchases||[]).length||(saved.shoppingList||[]).length||(saved.events||[]).length;
    if(!hasContent)return {...seededState(),familyName:saved.familyName||"Nossa família",memberName:saved.memberName||"Você"};
    return {...blankState(),...saved,billTemplates:saved.billTemplates||[],monthlyPlans:saved.monthlyPlans||{},events:saved.events||[],acquisitions:saved.acquisitions||[],marketPurchases:saved.marketPurchases||[],shoppingList:saved.shoppingList||[]};
  }catch{return seededState()}
}
let state = loadState();
if(applyPlannerDefaults(state))localStorage.setItem(DB_KEY,JSON.stringify(state));
let selectedMonth = state.defaultMonth || today.slice(0,7);
window.getPlannerState=()=>state;
window.applyPlannerCloudState=(remote)=>{
  state={...blankState(),...(remote||{}),billTemplates:remote?.billTemplates||[],monthlyPlans:remote?.monthlyPlans||{},events:remote?.events||[],acquisitions:remote?.acquisitions||[],funds:remote?.funds||[],marketPurchases:remote?.marketPurchases||[],shoppingList:remote?.shoppingList||[]};const migrated=applyPlannerDefaults(state);
  selectedMonth=state.defaultMonth||selectedMonth;
  localStorage.setItem(DB_KEY,JSON.stringify(state));
  if(migrated&&window.plannerCloud?.queueSave)window.plannerCloud.queueSave(state);
  render();
};
function saveState(){
  localStorage.setItem(DB_KEY,JSON.stringify(state));
  localStorage.setItem("planner-familiar-pending-v1",JSON.stringify(state));
  render();
  if(window.plannerCloud?.queueSave)window.plannerCloud.queueSave(state);
  $("#syncText").textContent="Salvo neste dispositivo";
  $("#syncDetail").textContent="Sincronizando alterações…";
}
function money(v){return Number(v||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
function dateBR(v){if(!v)return "";return new Date(v+"T12:00:00").toLocaleDateString("pt-BR")}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}
function showView(name){if(!$("#view-"+name))return;$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+name));$$(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===name));const titles={inicio:"",movimentacoes:"Movimentações",contas:"Contas e compromissos",mercado:"Mercado inteligente",metas:"Metas e projetos",agenda:"Agenda familiar",chat:"Chat financeiro",configuracoes:"Configurações"};$("#pageTitle").textContent=titles[name]||"Planner Familiar";if(name==="inicio")updateGreeting();window.scrollTo({top:0,behavior:"smooth"})}
// No celular, o painel começa enxuto; os detalhes ficam disponíveis sob demanda.
const dashboardStats=$("#view-inicio .stat-grid");
if(dashboardStats&&!$("#mobileDashboardMore")){
  const more=document.createElement("button");
  more.id="mobileDashboardMore";more.type="button";more.textContent="＋ Ver orientação e detalhes do mês";
  dashboardStats.insertAdjacentElement("afterend",more);
  document.body.classList.add("dashboard-details-collapsed");
  more.addEventListener("click",()=>{
    const open=document.body.classList.toggle("dashboard-details-collapsed")===false;
    more.textContent=open?"− Recolher detalhes do mês":"＋ Ver orientação e detalhes do mês";
    if(open)$("#view-inicio .advice-panel")?.scrollIntoView({behavior:"smooth",block:"start"});
  });
}
// O cabeçalho e o botão do menu permanecem sempre acessíveis no celular.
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
// Navegação delegada: um único ponto de entrada para desktop e celular.
document.addEventListener("click",e=>{
  const nav=e.target.closest(".nav-item[data-view]");
  if(nav){e.preventDefault();showView(nav.dataset.view);closeMobileMenu();return;}
  const go=e.target.closest("[data-go]");
  if(go){e.preventDefault();showView(go.dataset.go);closeMobileMenu();}
},true);
if(mobileMenuToggle)mobileMenuToggle.addEventListener("click",()=>document.body.classList.contains("mobile-menu-open")?closeMobileMenu():openMobileMenu());
if(mobileMenuBackdrop)mobileMenuBackdrop.addEventListener("click",closeMobileMenu);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMobileMenu()});
window.addEventListener("resize",()=>{if(window.innerWidth>680)closeMobileMenu()});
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
document.addEventListener("click",e=>{const card=e.target.closest("[data-fund-open]");if(!card)return;const fund=state.funds.find(x=>x.id===card.dataset.fundOpen);if(fund)openFundDetail(fund);});
$("#fundDetailBody").addEventListener("submit",e=>{
 if(e.target.id!=="fundDepositForm")return;
 e.preventDefault();
 const fund=(state.funds||[]).find(x=>x.id===$("#fundDetailTitle").dataset.fundId);
 if(!fund)return;
 const data=Object.fromEntries(new FormData(e.target));
 const amount=Number(data.amount);
 if(!Number.isFinite(amount)||amount<=0){toast("Digite um valor válido.");return;}
 fund.saved=Number(fund.saved||0)+amount;
 const linkedGoals={"seed-fund-cecilia-own":"seed-goal-cecilia","seed-fund-car-kit":"seed-goal-car","seed-fund-nordeste":"seed-goal-nordeste","seed-fund-aparecida":"seed-goal-aparecida","seed-fund-christmas":"seed-goal-christmas","seed-fund-emergency-2027":"seed-goal-reserve"};
 const linkedGoal=(state.goals||[]).find(g=>g.id===linkedGoals[fund.id]);
 if(linkedGoal){linkedGoal.saved=fund.saved;if(fund.target>0)linkedGoal.target=fund.target;}
 if(data.account?.trim())fund.account=data.account.trim();
 fund.status="Depósito registrado";
 saveState();$("#fundDetailDialog").close();toast("Valor guardado atualizado na caixinha!");
});
$("#goalList").addEventListener("click",e=>{
 const card=e.target.closest("[data-goal-detail]");if(!card)return;
 const goal=state.goals.find(g=>g.id===card.dataset.goalDetail);if(!goal)return;
 const pct=goal.target?Math.min(100,Number(goal.saved||0)/goal.target*100):0;
 $("#goalDetailTitle").textContent=goal.name;
 const artById={"seed-goal-car":goalArtwork("car"),"seed-goal-nordeste":goalArtwork("nordeste"),"seed-goal-aparecida":goalArtwork("aparecida"),"seed-goal-cecilia":goalArtwork("birthday"),"seed-goal-christmas":goalArtwork("christmas"),"seed-goal-reserve":goalArtwork("reserve"),"seed-goal-work":goalArtwork("work"),"seed-goal-wardrobe":goalArtwork("wardrobe"),"seed-goal-wedding":goalArtwork("wedding")};
 const art=artById[goal.id]||goalArtwork(goal.theme||"work");
 const checklist=Array.isArray(goal.checklist)?goal.checklist:[];
 let rows="";
 if(checklist.length){rows='<div class="goal-detail-section"><h3>Etapas e despesas</h3><div class="goal-task-list">';
 checklist.forEach((item,i)=>{rows+='<div class="goal-task-row"><div class="goal-task-main"><strong>'+esc(item.name)+'</strong><small>Estimativa: '+esc(item.cost||"A definir")+'</small></div><label class="goal-task-paid">Já pago (R$)<input class="goal-actual-input" type="number" min="0" step="0.01" placeholder="0,00" value="'+(Number(item.actualPaid||0)||"")+'" data-goal-paid="'+esc(goal.id)+'" data-task-index="'+i+'" aria-label="Valor pago em '+esc(item.name)+'"></label><label class="goal-task-status">Situação<select data-goal-task="'+esc(goal.id)+'" data-task-index="'+i+'"><option '+(item.status==="Pendente"?"selected":"")+' >Pendente</option><option '+(item.status==="Reservado"?"selected":"")+' >Reservado</option><option '+(item.status==="Contratado"?"selected":"")+' >Contratado</option><option '+(item.status==="Concluído"?"selected":"")+' >Concluído</option><option '+(item.status==="Plano B"?"selected":"")+' >Plano B</option></select></label></div>'});
 rows+="</div></div>";}
 $("#goalDetailBody").innerHTML='<div class="goal-profile-cover"><img src="'+art+'" alt="Ilustração completa de '+esc(goal.name)+'"></div><div class="goal-profile-summary"><div><span class="eyebrow">NOSSO PROJETO</span><h3>'+esc(goal.name)+'</h3><p>'+esc(goal.description||goal.note||"Acompanhe aqui os próximos passos deste projeto.")+'</p></div><div class="goal-profile-values"><strong>'+money(goal.target||0)+'</strong><small>Meta · '+money(goal.saved||0)+' guardados</small></div></div><div class="goal-detail-progress"><div class="goal-meta"><span>Progresso da meta</span><strong>'+pct.toFixed(0)+'%</strong></div><div class="progress-track"><div class="progress-fill" style="width:'+pct+'%"></div></div></div>'+rows+'<form id="goalTaskForm" class="goal-add-task-form" data-goal-id="'+esc(goal.id)+'"><h3>Adicionar etapa ou despesa</h3><label>O que precisamos organizar?<input name="name" required maxlength="100" placeholder="Ex.: Comprar os ingressos"></label><label>Valor estimado (opcional)<input name="cost" maxlength="60" placeholder="Ex.: R$ 400,00"></label><button class="button secondary" type="submit">＋ Adicionar ao projeto</button></form>'+(goal.note?'<div class="goal-detail-note">'+esc(goal.note)+'</div>':"");
 $("#goalDetailDialog").showModal();
});
$("#goalDetailBody").addEventListener("submit",e=>{
 if(e.target.id!=="goalTaskForm")return;
 e.preventDefault();
 const goal=state.goals.find(g=>g.id===e.target.dataset.goalId);if(!goal)return;
 const data=Object.fromEntries(new FormData(e.target));
 const name=String(data.name||"").trim();if(!name)return;
 if(!Array.isArray(goal.checklist))goal.checklist=[];
 goal.checklist.push({name,cost:String(data.cost||"A definir").trim()||"A definir",status:"Pendente",actualPaid:0});
 saveState();
 const button=$("#goalList [data-goal-detail='"+CSS.escape(goal.id)+"']");
 $("#goalDetailDialog").close();
 if(button)button.click();
 toast("Etapa adicionada ao projeto.");
});
$("#goalDetailBody").addEventListener("change",e=>{
 const select=e.target.closest("[data-goal-task]");
 const paid=e.target.closest("[data-goal-paid]");
 const goalId=select?.dataset.goalTask||paid?.dataset.goalPaid;
 const index=Number((select||paid)?.dataset.taskIndex);
 const goal=state.goals.find(g=>g.id===goalId);
 if(!goal?.checklist?.[index])return;
 if(select)goal.checklist[index].status=select.value;
 if(paid)goal.checklist[index].actualPaid=Number(paid.value||0);
 saveState();
});
$("#goalForm").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;const d=Object.fromEntries(new FormData(f));state.goals.push({id:crypto.randomUUID(),...d,target:Number(d.target),saved:Number(d.saved)});saveState();f.closest("dialog").close();toast("Meta criada.")});
$("#addAcquisition").addEventListener("click",()=>{const f=$("#acquisitionForm");f.reset();f.elements.reserved.value=0;f.elements.priority.value="Média";f.elements.status.value="Desejo";$("#acquisitionDialog").showModal()});
$("#acquisitionForm").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget,d=Object.fromEntries(new FormData(f));state.acquisitions.push({id:crypto.randomUUID(),name:String(d.name||"").trim(),category:d.category||"Outros",estimated:Number(d.estimated||0),foundPrice:Number(d.foundPrice||0),reserved:Number(d.reserved||0),priority:d.priority||"Média",status:d.status||"Desejo",image:String(d.image||"").trim(),productUrl:String(d.productUrl||"").trim(),notes:String(d.notes||"").trim(),createdAt:new Date().toISOString()});saveState();f.closest("dialog").close();toast("Aquisição adicionada à lista!")});
$("#acquisitionList").addEventListener("click",e=>{const b=e.target.closest("[data-acquisition-detail]");if(!b)return;const x=state.acquisitions.find(v=>v.id===b.dataset.acquisitionDetail);if(x)openAcquisitionDetail(x)});
$("#acquisitionDetailBody").addEventListener("submit",e=>{if(e.target.id!=="acquisitionUpdateForm")return;e.preventDefault();const x=state.acquisitions.find(v=>v.id===e.target.dataset.acquisitionId);if(!x)return;const d=Object.fromEntries(new FormData(e.target));x.reserved=Number(d.reserved||0);x.status=d.status;saveState();$("#acquisitionDetailDialog").close();toast("Aquisição atualizada.")});
$("#acquisitionDetailBody").addEventListener("click",e=>{const b=e.target.closest("[data-acquisition-delete]");if(!b)return;if(!confirm("Excluir esta aquisição?"))return;state.acquisitions=state.acquisitions.filter(x=>x.id!==b.dataset.acquisitionDelete);saveState();$("#acquisitionDetailDialog").close();toast("Aquisição excluída.")});
$$("[data-goal-tab]").forEach(b=>b.addEventListener("click",()=>{const t=b.dataset.goalTab;$$("[data-goal-tab]").forEach(x=>x.classList.toggle("active",x===b));$("#goalTabMetas").hidden=t!=="metas";$("#goalTabAcquisitions").hidden=t!=="aquisicoes";$("#addGoal").hidden=t!=="metas";$("#addAcquisition").hidden=t!=="aquisicoes"}));

function monthLabel(month){const [y,m]=month.split("-").map(Number);return new Date(y,m-1,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}
function monthDiff(a,b){const [ay,am]=a.split("-").map(Number),[by,bm]=b.split("-").map(Number);return (by-ay)*12+bm-am}
function ensureMonthBills(month){
  state.billTemplates.forEach(t=>{
    const diff=monthDiff(t.startMonth,month);
    if(diff<0||(t.endMonth&&month>t.endMonth))return;
    if(t.kind==="installment"&&t.installmentTotal&&t.installmentCurrent+diff>t.installmentTotal)return;
    const id=`${t.id}-${month}`;
    if(state.bills.some(b=>b.id===id))return;
    const lastDay=new Date(Number(month.slice(0,4)),Number(month.slice(5,7)),0).getDate();
    const day=t.dueDay?Math.min(t.dueDay,lastDay):null;
    state.bills.push({id,templateId:t.id,name:t.name,amount:(t.id==="seed-laser"&&month==="2027-01"?240:t.amount),member:t.member,kind:t.kind,month,due:day?`${month}-${String(day).padStart(2,"0")}`:null,paid:false,installmentNumber:t.kind==="installment"?t.installmentCurrent+diff:null,installmentTotal:t.installmentTotal||null,recurring:true,note:(t.id==="seed-laser"&&month==="2027-01"?"Valor excepcional: dezembro/2026 em atraso + janeiro/2027.":undefined)});
  });
}
function buildMonthlyAdvice(plan,monthBills){
 const income=Number(plan?.amount||0);
 const committed=monthBills.reduce((s,b)=>s+Number(b.amount||0),0);
 const paid=monthBills.filter(b=>b.paid).reduce((s,b)=>s+Number(b.amount||0),0);
 const grocery=Number(plan?.groceryBudget??1600),fuel=Number(plan?.fuelBudget??175);
 const remaining=income-committed-grocery-fuel;
 if(!income)return {headline:"Ainda falta informar a renda prevista.",detail:"Cadastre a entrada esperada para acompanhar o mês com segurança.",items:[],tone:"neutral"};
 const next=(state.events||[]).filter(e=>e.month&&e.month>=selectedMonth).sort((a,b)=>a.month.localeCompare(b.month))[0];
 let detail=remaining>=0
  ?"O foco é pagar os compromissos, cobrir mercado e combustível e preservar dinheiro disponível até o próximo salário."
  :"As contas e despesas essenciais estimadas ultrapassam a entrada prevista. Evite novos compromissos e revise os valores antes de separar dinheiro.";
 if(next)detail+=" Próximo evento importante: "+next.title+" ("+(next.dateLabel||monthLabel(next.month))+").";
 return {headline:"Resumo de "+monthLabel(selectedMonth)+": "+(remaining>=0?"organização e proteção do saldo.":"atenção ao orçamento."),detail,items:[
  {label:"Entrada prevista",value:money(income)},
  {label:"Contas do mês",value:money(committed),note:paid>0?money(paid)+" já marcados como pagos":"Acompanhe os vencimentos"},
  {label:"Mercado + combustível estimados",value:money(grocery+fuel)},
  {label:"Saldo após essas previsões",value:money(remaining),note:"Estimativa antes de outros gastos variáveis"}
 ],tone:remaining>=0?"positive":"caution"};
}
function normalizeMarketName(value){return String(value||"").trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ")}
function marketBaseUnit(unit){return unit==="g"?"kg":unit==="ml"?"L":unit||"un."}
function marketBasePrice(p){const unit=p.unit||"un.";const value=Number(p.unitPrice||0);return unit==="g"||unit==="ml"?value*1000:value}
function renderMarket(){
  const purchases=(state.marketPurchases||[]).slice().sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  const list= $("#marketHistory");
  if(list)list.innerHTML=purchases.length?purchases.slice(0,30).map(p=>{
    const previous=purchases.filter(x=>normalizeMarketName(x.name)===normalizeMarketName(p.name)&&normalizeMarketName(x.brand)===normalizeMarketName(p.brand)&&marketBaseUnit(x.unit)===marketBaseUnit(p.unit)&&x.id!==p.id&&(x.date||"")<(p.date||"")).sort((a,b)=>(b.date||"").localeCompare(a.date||""))[0];
    const delta=previous?marketBasePrice(p)-marketBasePrice(previous):null;
    const pct=previous&&Number(previous.unitPrice)>0?(delta/marketBasePrice(previous))*100:null;const trend=delta===null?"Sem histórico":Math.abs(delta)<0.005?"Preço estável":delta>0?"Subiu "+money(delta)+(pct!==null?" ("+pct.toFixed(1).replace(".",",")+"%)":""):"Caiu "+money(Math.abs(delta))+(pct!==null?" ("+Math.abs(pct).toFixed(1).replace(".",",")+"%)":"");
    const cls=delta===null?"":Math.abs(delta)<0.005?"positive":delta>0?"negative":"positive";
    return '<div class="market-item"><div class="movement-icon">🛒</div><div class="movement-main"><strong>'+esc(p.name)+'</strong><small>'+dateBR(p.date)+' · '+esc(p.store||"Mercado não informado")+' · '+esc(p.quantity)+" "+esc(p.unit||"un.")+'</small><small>Preço: '+money(marketBasePrice(p))+'/'+esc(marketBaseUnit(p.unit))+'</small><small class="'+cls+'">'+trend+(previous?" · anterior "+money(marketBasePrice(previous))+"/"+marketBaseUnit(previous.unit):"")+'</small></div><strong class="movement-amount">'+money(p.total)+'</strong><button class="text-button" data-market-delete="'+p.id+'">Excluir</button></div>';
  }).join(""):empty("📊","Ainda não há preços registrados","Registre alguns itens das compras para começar a comparar os meses.");
  const monthTotals={};purchases.forEach(p=>{const m=(p.date||"").slice(0,7);if(m)monthTotals[m]=(monthTotals[m]||0)+Number(p.total||0)});;
  const analysisMonth=$("#marketAnalysisMonth")?.value||selectedMonth;
  const currentCats={},previousCats={};
  const d=new Date(Number(analysisMonth.slice(0,4)),Number(analysisMonth.slice(5,7))-1,1);
  d.setMonth(d.getMonth()-1);
  const previousMonth=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
  purchases.forEach(p=>{
    const m=(p.date||"").slice(0,7),cat=p.category||"Outros";
    if(m===analysisMonth)currentCats[cat]=(currentCats[cat]||0)+Number(p.total||0);
    if(m===previousMonth)previousCats[cat]=(previousCats[cat]||0)+Number(p.total||0);
  });
  const categoryEl=$("#marketCategoryAnalysis");
  if(categoryEl){
    const cats=[...new Set([...Object.keys(currentCats),...Object.keys(previousCats)])];
    categoryEl.innerHTML=cats.length?cats.sort((a,b)=>(currentCats[b]||0)-(currentCats[a]||0)).map(cat=>{
      const now=currentCats[cat]||0,before=previousCats[cat]||0;
      const change=before>0?((now-before)/before*100):null;
      const changeLabel=change===null?"sem base anterior":(change>0?"+":"")+change.toFixed(1).replace(".",",")+"% vs. mês anterior";
      return '<div class="mini-row"><span>'+esc(cat)+'</span><strong>'+money(now)+' <small class="muted">'+changeLabel+'</small></strong></div>';
    }).join(""):empty("🧮","Sem dados por categoria","Registre produtos e categorias para comparar os gastos do mês.");
  }
  const monthKeys=Object.keys(monthTotals).sort().reverse().slice(0,4);
  const totals=$("#marketMonthTotals");if(totals)totals.innerHTML=monthKeys.length?monthKeys.map(m=>'<div class="mini-row"><span>'+monthLabel(m)+'</span><strong>'+money(monthTotals[m])+'</strong></div>').join(""):empty("🧺","Sem compras registradas","Os totais aparecerão conforme você adicionar itens.");
  const planMonth=$("#marketPlanMonth")?.value||selectedMonth;
  const monthItems=(state.shoppingList||[]).filter(i=>(i.month||selectedMonth)===planMonth);
  const statusLabels={suggested:"✨ Sugestão — revisar",need:"🛒 Precisa comprar",stock:"🏠 Ainda temos",skip:"⏭️ Não precisa",bought:"✅ Comprado"};
  const shop=$("#shoppingItems");
  if(shop)shop.innerHTML=monthItems.length?monthItems.map(item=>{
    const status=item.status||(item.checked?"bought":"need");
    return '<div class="market-item shopping-review-item"><div class="movement-main"><strong>'+esc(item.name)+'</strong><small>'+esc(item.quantity||1)+' '+esc(item.unit||"un.")+(item.brand?" · "+esc(item.brand):"")+(item.reason?' · '+esc(item.reason):"")+'</small></div><select class="shopping-status" data-shopping-status="'+item.id+'" aria-label="Situação de '+esc(item.name)+'">'+Object.entries(statusLabels).map(([value,label])=>'<option value="'+value+'" '+(status===value?"selected":"")+'>'+label+'</option>').join("")+'</select><button class="text-button" data-shopping-delete="'+item.id+'">Remover</button></div>';
  }).join(""):empty("📝","Lista vazia por enquanto","Adicione os produtos que precisam ser avaliados neste mês.");
  const pending=monthItems.filter(i=>["need","suggested",undefined].includes(i.status)&&!i.checked).length;
  const countEl=$("#shoppingCount");if(countEl)countEl.textContent=pending+" item(ns) para revisar/comprar · "+monthItems.length+" na lista";
  const closeEl=$("#marketMonthClose");
  if(closeEl){const bought=monthItems.filter(i=>i.status==="bought"||(!i.status&&i.checked)).length,need=monthItems.filter(i=>i.status==="need").length,stock=monthItems.filter(i=>i.status==="stock").length,skip=monthItems.filter(i=>i.status==="skip").length;closeEl.textContent=monthItems.length?("Fechamento de "+monthLabel(planMonth)+": "+bought+" comprado(s), "+need+" necessário(s), "+stock+" ainda em estoque e "+skip+" dispensado(s). As compras registradas no histórico alimentam as sugestões do próximo mês."):"Escolha o mês e revise os produtos. No fechamento, suas decisões ajudam a montar a próxima lista.";}
}
function goalArtwork(kind){
 const scenes={
 car:`<path d="M170 252h500l-28-84q-9-27-38-35l-88-26H300q-25 0-43 22l-67 85-20 8z" fill="#c8463d" stroke="#762b2a" stroke-width="9" stroke-linejoin="round"/><path d="M245 202l52-69q9-12 24-12h185l75 24 37 57z" fill="#dce9e7" stroke="#762b2a" stroke-width="7"/><path d="M405 122v80M520 126l17 76" stroke="#762b2a" stroke-width="7"/><circle cx="280" cy="257" r="48" fill="#26333a"/><circle cx="280" cy="257" r="22" fill="#d7d9d5"/><circle cx="590" cy="257" r="48" fill="#26333a"/><circle cx="590" cy="257" r="22" fill="#d7d9d5"/><path d="M174 212h-30q-18 0-18 18v22h55M670 212h31q18 0 18 18v22h-55" fill="none" stroke="#762b2a" stroke-width="9"/><path d="M180 225h42M650 225h35" stroke="#ffe8a3" stroke-width="12" stroke-linecap="round"/>`,
 nordeste:`<circle cx="600" cy="105" r="54" fill="#ffd77b"/><path d="M0 250q150-70 290 0t290 0 300 0v110H0z" fill="#54a8a0"/><path d="M0 288q170-50 340 0t340 0 200 0v72H0z" fill="#e5c28a"/><path d="M160 275q-5-95 15-145M175 145q-52-55-90-25 38 3 90 25M175 145q23-67 85-63-36 30-85 63M175 145q-5-78-48-93 20 45 48 93" fill="none" stroke="#426e48" stroke-width="15" stroke-linecap="round"/>`,
 birthday:`<path d="M270 245h260v85H270z" fill="#f2a2a8"/><path d="M290 205h220v50H290z" fill="#fff0d5"/><path d="M350 205v-55M400 205v-55M450 205v-55" stroke="#e9a63d" stroke-width="8"/><path d="M350 150q-22-27 0-48 22 21 0 48M400 150q-22-27 0-48 22 21 0 48M450 150q-22-27 0-48 22 21 0 48" fill="#ffd36f"/><path d="M210 130q-42-55 0-85 42 30 0 85M575 150q-42-55 0-85 42 30 0 85" fill="#d889b8"/><path d="M210 130v70M575 150v55" stroke="#a85d8c" stroke-width="5"/>`,
 aparecida:`<path d="M80 285h660v38H80z" fill="#c98e58"/><path d="M145 285V170q0-22 22-22h105q22 0 22 22v115M526 285V170q0-22 22-22h105q22 0 22 22v115" fill="#d8a16d" stroke="#9a6847" stroke-width="9"/><path d="M290 285V190q0-105 120-135 120 30 120 135v95z" fill="#e7b77e" stroke="#9a6847" stroke-width="9"/><path d="M340 285v-90q0-70 70-90 70 20 70 90v90z" fill="#7e9f9a"/><path d="M375 285v-58q0-36 35-50 35 14 35 50v58" fill="#f7e8c9"/><path d="M390 285v-54q0-20 20-28 20 8 20 28v54" fill="#b77a50"/><path d="M190 148V85h55v63M575 148V85h55v63" fill="#d7a06b" stroke="#9a6847" stroke-width="8"/><path d="M184 85l34-38 34 38M569 85l34-38 34 38" fill="#b87951"/><path d="M410 48V18m-13 13h26" stroke="#b87951" stroke-width="7" stroke-linecap="round"/><path d="M110 285q300-28 600 0" fill="none" stroke="#f4d9ad" stroke-width="8"/>`,
 wardrobe:`<path d="M220 72h380v270H220z" fill="#b77d4d" stroke="#795238" stroke-width="10"/><path d="M250 100h150v215H250zM420 100h150v215H420z" fill="#e5c39a"/><path d="M270 130h110v7H270zM440 130h110v7H440z" fill="#8b5c3d"/><path d="M290 150v70m40-70v70m40-70v70" stroke="#6d8067" stroke-width="9" stroke-linecap="round"/><path d="M280 154q10-18 20 0l-5 58h-10zM320 154q10-18 20 0l-5 58h-10zM360 154q10-18 20 0l-5 58h-10z" fill="#d88f79"/><path d="M450 165h90m-90 18h90m-90 18h90" stroke="#9b7657" stroke-width="10" stroke-linecap="round"/><path d="M265 250h120v55H265zM435 250h120v55H435z" fill="#c49364"/><circle cx="405" cy="205" r="6" fill="#f2d889"/><path d="M650 280q-15-90 22-130m-22 40q-42-45-65-20 30 0 65 20m0-3q15-53 54-51-25 23-54 51" fill="none" stroke="#62855f" stroke-width="10" stroke-linecap="round"/>`,
 wedding:`<circle cx="650" cy="85" r="48" fill="#f2d889"/><path d="M0 250q160-85 320 0t320 0 180 0v130H0z" fill="#4d9d98"/><path d="M0 300q170-45 340 0t340 0 140 0v80H0z" fill="#e5c28a"/><path d="M155 300q-10-105 15-165m-15 45q-50-48-88-20 40 0 88 20m0-8q24-58 75-52-36 23-75 52" fill="none" stroke="#426e48" stroke-width="14" stroke-linecap="round"/><path d="M480 230h120v90H480z" fill="#f2b99b"/><path d="M500 230v-30m40 30v-30m40 30v-30" stroke="#fff0d5" stroke-width="7"/>`,
 christmas:`<path d="M410 75l-70 90h45l-75 85h65l-85 90h240l-85-90h65l-75-85h45z" fill="#2d7754"/><path d="M410 58l12 23h26l-21 16 8 26-25-16-25 16 8-26-21-16h26z" fill="#f4cf72"/><g fill="#f5c76d"><circle cx="360" cy="188" r="10"/><circle cx="455" cy="220" r="11"/><circle cx="390" cy="270" r="10"/><circle cx="470" cy="300" r="9"/></g><path d="M560 280q40-55 80 0v70H560z" fill="#bd5147"/>`,
 reserve:`<path d="M410 70l155 55v105q0 105-155 150Q255 335 255 230V125z" fill="#6f9b80" stroke="#d9edcf" stroke-width="12"/><path d="M410 130l95 35v65q0 65-95 100-95-35-95-100v-65z" fill="#315e49"/><path d="M370 235l28 30 62-72" fill="none" stroke="#f7edcf" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>`,
 work:`<path d="M240 115h340v230H240z" fill="#e7d9bd"/><path d="M275 145h270v170H275z" fill="#fff8e9"/><path d="M310 175h18v105h-18zM355 175h18v105h-18zM400 175h18v105h-18z" fill="#d76c55"/><path d="M455 180h65M455 205h65M455 230h50" stroke="#6d927a" stroke-width="12" stroke-linecap="round"/><path d="M220 345h380" stroke="#8c6f4e" stroke-width="18" stroke-linecap="round"/>`
 };
 const bg={car:"#dce8e2",nordeste:"#c9e8e7",birthday:"#f7dce2",christmas:"#d9e8d8",reserve:"#dce9df",work:"#e8e0cf",aparecida:"#f1dfc4",wardrobe:"#ead8bd",wedding:"#cde6e4"}[kind]||"#e8e0cf";
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 380"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${bg}"/><stop offset="1" stop-color="#f6efe2"/></linearGradient></defs><rect width="820" height="380" fill="url(#g)"/><circle cx="95" cy="80" r="65" fill="#fff" opacity=".25"/><circle cx="720" cy="65" r="90" fill="#fff" opacity=".2"/><path d="M0 315q205-45 410 0t410 0v65H0z" fill="#718c78" opacity=".22"/>${scenes[kind]||scenes.work}</svg>`;
 return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
function fundIconSVG(id){
 const paths={
  "seed-fund-cecilia-own":'<path d="M5 11h14l-1.2 9H6.2L5 11Z"/><path d="M7 11c0-2 2-2 2-4 0 2 2 2 2 4 0-2 2-2 2-4 0 2 2 2 2 4"/><path d="M12 3v2m-5 1-1-1m11 1 1-1"/><path d="M9 15h.01M15 15h.01"/>',
  "seed-fund-wardrobe":'<path d="M5 4h14v16H5z"/><path d="M12 4v16M9 9v2M15 9v2"/>',
  "seed-fund-car-kit":'<path d="m5 11 2-5h10l2 5"/><path d="M4 11h16v7H4z"/><path d="M7 18v2m10-2v2M7 14h.01M17 14h.01"/>',
  "seed-fund-nordeste":'<path d="M3 12 21 5l-7 16-3-7-8-2Z"/><path d="m11 14 4-4"/>',
  "seed-fund-aparecida":'<path d="M4 20h16M6 20V9l6-5 6 5v11"/><path d="M9 20v-6h6v6M12 2v5M9 5h6"/><path d="M4 9h16"/>',
  "seed-fund-christmas":'<path d="m12 3 2.5 5H18l-3 3 1.2 5L12 13l-4.2 3L9 11l-3-3h3.5z"/><path d="M12 16v5m-4 0h8"/>',
  "seed-fund-emergency-2027":'<path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/><path d="M12 8v5m0 3h.01"/>'
 };
 return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(paths[id]||'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 12h8"/>')+'</svg>';
}
function fundCardHTML(f){
 const p=f.target?Math.min(100,Number(f.saved||0)/f.target*100):0;
 const monthly=Number(f.monthlyDestinations?.[selectedMonth]||0);
 const availableBuffer=Number(state.monthlyBufferByMonth?.[selectedMonth]??1000);
 const colors={birthday:"fund-peach",wardrobe:"fund-lilac",car:"fund-sage",trip:"fund-blue",aparecida:"fund-gold",christmas:"fund-rose",reserve:"fund-mint"};
 return `<article class="fund-card ${colors[f.theme]||"fund-sage"}"><button type="button" class="fund-card-button" data-fund-open="${esc(f.id)}"><span class="fund-card-art">${fundIconSVG(f.id)}</span><span class="fund-card-status">${Number(f.saved||0)>0?"Em andamento":"Planejada"}</span><strong class="fund-card-name">${esc(f.name)}</strong><span class="fund-card-description">${esc(f.note||"Um passo de cada vez.")}</span><span class="fund-card-values"><strong>${money(f.saved||0)}</strong><small>${f.target? "de "+money(f.target):"meta a definir"}</small></span><span class="fund-card-destination"><small>${monthly>0?"DESTINAR EM "+monthLabel(selectedMonth).toUpperCase():"SEM APORTE PREVISTO NO MÊS"}</small><strong>${monthly>0?money(monthly):(f.id==="seed-fund-emergency-2027"?"Manter "+money(availableBuffer)+" livres":"R$ 0,00")}</strong></span><span class="fund-progress"><i style="width:${p}%"></i></span><span class="fund-card-action">Abrir caixinha <b>↗</b></span></button></article>`;
}
function renderFundCards(){
 const funds=(state.funds||[]).filter(f=>f.kind==="savings");
 const dashboardIds=["seed-fund-cecilia-own","seed-fund-car-kit","seed-fund-nordeste","seed-fund-aparecida"];
 const featured=dashboardIds.map(id=>funds.find(f=>f.id===id)).filter(Boolean);
 $("#dashboardFundCards").innerHTML=featured.length?featured.map(fundCardHTML).join(""):empty("🏦","Suas caixinhas aparecerão aqui","Crie uma reserva para cada objetivo.");
}
function openFundDetail(fund){
 const pct=fund.target?Math.min(100,Number(fund.saved||0)/fund.target*100):0;
 $("#fundDetailTitle").textContent=fund.name;$("#fundDetailTitle").dataset.fundId=fund.id;
 $("#fundDetailBody").innerHTML=`<div class="fund-detail-hero"><span class="fund-detail-icon">${fundIconSVG(fund.id)}</span><div><strong>${money(fund.saved||0)}</strong><small>${fund.target?"de "+money(fund.target)+" guardados":"Objetivo ainda sem valor definido"}</small></div></div><p class="fund-detail-description">${esc(fund.description||fund.note||"Guarde um pouco de cada vez.")}</p><div class="fund-detail-monthly"><span>${fund.id==="seed-fund-emergency-2027"?"Disponível para atravessar o mês":"Destinar em "+esc(monthLabel(selectedMonth))}</span><strong>${fund.id==="seed-fund-emergency-2027"?money(state.monthlyBufferByMonth?.[selectedMonth]??1000):money(fund.monthlyDestinations?.[selectedMonth]||0)}</strong></div><div class="fund-detail-progress"><div class="goal-meta"><span>Progresso</span><strong>${pct.toFixed(0)}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div><div class="fund-detail-location"><span>🏦 Onde está guardado?</span><strong>${esc(fund.account||"Ainda não informado")}</strong></div><form id="fundDepositForm" class="fund-deposit-form"><label>Quanto você já guardou? (R$)<input name="amount" type="number" min="0.01" step="0.01" placeholder="Ex.: 100,00" required></label><label>Onde guardou?<input name="account" value="${esc(fund.account==="A definir"?"":fund.account||"")}" placeholder="Ex.: Caixinha do Nubank"></label><button class="button primary" type="submit">✓ Já guardei esse valor</button><small>Registre aqui depois de separar ou transferir o dinheiro. O planner acompanha, mas não movimenta sua conta bancária.</small></form>`;
 $("#fundDetailDialog").showModal();
}

let agendaMonth=today.slice(0,7),agendaSelectedDay=today;
function agendaMonthName(v){const [y,m]=v.split("-").map(Number);return new Date(y,m-1,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"}).replace(/^./,c=>c.toUpperCase())}
function agendaIcon(t){return t==="birthday"?"🎂":t==="trip"?"🧳":t==="bill"?"💳":t==="reminder"?"🔔":"🌿"}
function renderAgendaSummary(){
 const plan=state.monthlyPlans[agendaMonth]||{};
 const bills=(state.bills||[]).filter(b=>(b.month||b.due?.slice(0,7))===agendaMonth);
 const pendingTotal=bills.filter(b=>!b.paid).reduce((n,b)=>n+Number(b.amount||0),0);
 const events=(state.events||[]).filter(e=>(e.date||e.startDate)?.startsWith(agendaMonth)).sort((a,b)=>(a.date||a.startDate).localeCompare(b.date||b.startDate));
 const event=events[0];
 $("#agendaSummaryMonth").textContent=agendaMonthName(agendaMonth);
 $("#agendaSummaryIncome").textContent=plan.amount?money(plan.amount):"A definir";
 $("#agendaSummaryIncomeDate").textContent=plan.date?(plan.received?"Recebido em ":"Previsto para ")+dateBR(plan.date):(plan.note?.includes("5º dia útil")?"Previsão: 5º dia útil":"Data a confirmar");
 $("#agendaSummaryBillsTotal").textContent=money(pendingTotal);
 $("#agendaSummaryBillsStatus").textContent="Total de contas pendentes no mês";
 $("#agendaSummaryEventCard").hidden=!event;
 if(event){
  $("#agendaSummaryEventTitle").textContent=event.title;
  $("#agendaSummaryEventDate").textContent=dateBR(event.date||event.startDate);
 }
}
function renderAgenda(){
 ensureMonthBills(agendaMonth);
 renderAgendaSummary();
 const [y,m]=agendaMonth.split("-").map(Number),offset=new Date(y,m-1,1).getDay(),count=new Date(y,m,0).getDate(),cells=Math.ceil((offset+count)/7)*7;
 $("#agendaMonthTitle").textContent=agendaMonthName(agendaMonth);$("#agendaMonthSubtitle").textContent=agendaMonth===today.slice(0,7)?"Mês atual":"Calendário familiar";
 const map=new Map(),add=(d,x)=>{if(!map.has(d))map.set(d,[]);map.get(d).push(x)};
 (state.events||[]).forEach(e=>{const d=e.date||e.startDate;if(d&&d.startsWith(agendaMonth))add(d,{...e,kind:"event"})});
 (state.bills||[]).filter(b=>b.due&&b.due.startsWith(agendaMonth)).forEach(b=>add(b.due,{...b,kind:"bill",title:b.name,details:(b.paid?"Pago":"Conta a vencer")+" · "+money(b.amount)}));
 let out="";for(let n=0;n<cells;n++){const d=new Date(y,m-1,n-offset+1),key=localISO(d),inside=d.getMonth()===m-1,items=map.get(key)||[];out+=`<button type="button" class="calendar-day ${inside?"":"outside"} ${key===today?"today":""} ${key===agendaSelectedDay?"selected":""}" data-agenda-day="${key}" aria-pressed="${key===agendaSelectedDay}"><span class="day-number">${d.getDate()}</span><span class="calendar-dots">${items.slice(0,3).map(v=>`<i class="${v.kind==="bill"?"bill":"event"}"></i>`).join("")}</span></button>`}
 $("#agendaCalendar").innerHTML=out;const chosen=map.get(agendaSelectedDay)||[];$("#agendaSelectedTitle").textContent=(agendaSelectedDay===today?"Hoje · ":"")+dateBR(agendaSelectedDay);
 $("#agendaDayList").innerHTML=chosen.length?chosen.map(v=>`<article class="agenda-entry ${v.kind}"><span class="agenda-entry-icon">${v.kind==="bill"?"💳":agendaIcon(v.type)}</span><div><strong>${esc(v.title)}</strong><p>${esc(v.details||"Compromisso da família")}</p>${v.approximate?"<small>Data aproximada — confirmar.</small>":""}${v.kind==="bill"?`<small>${v.paid?"✓ Pago":"Vencimento"} · ${money(v.amount)}</small>`:`<button class="agenda-entry-delete" type="button" data-agenda-delete="${esc(v.id)}">Excluir compromisso</button>`}</div></article>`).join(""):empty("☀️","Dia livre por aqui","Nenhum compromisso marcado para esta data.");
 const pending=(state.events||[]).filter(e=>!e.date&&!e.startDate&&e.month===agendaMonth);$("#agendaUndatedCount").textContent=pending.length;$("#agendaUndatedList").innerHTML=pending.length?pending.map(e=>`<article class="agenda-undated-item"><strong>${agendaIcon(e.type)} ${esc(e.title)}</strong><p>${esc(e.details||"Detalhes a confirmar.")}</p><small>${esc(e.dateLabel||"Dia ainda não definido")}${e.approximate?" · Data aproximada":""}</small></article>`).join(""):empty("🗓️","Nenhuma data pendente","Compromissos sem dia definido aparecerão aqui.");
}
$("#agendaPrev").addEventListener("click",()=>{const [y,m]=agendaMonth.split("-").map(Number);agendaMonth=localISO(new Date(y,m-2,1)).slice(0,7);agendaSelectedDay=agendaMonth+"-01";renderAgenda()});
$("#agendaNext").addEventListener("click",()=>{const [y,m]=agendaMonth.split("-").map(Number);agendaMonth=localISO(new Date(y,m,1)).slice(0,7);agendaSelectedDay=agendaMonth+"-01";renderAgenda()});
$("#agendaToday").addEventListener("click",()=>{agendaMonth=today.slice(0,7);agendaSelectedDay=today;renderAgenda()});
$("#agendaCalendar").addEventListener("click",e=>{const b=e.target.closest("[data-agenda-day]");if(!b)return;agendaSelectedDay=b.dataset.agendaDay;agendaMonth=agendaSelectedDay.slice(0,7);renderAgenda()});
$("#addAgendaEvent").addEventListener("click",()=>{const f=$("#agendaEventForm");f.reset();f.elements.date.value=agendaSelectedDay||today;$("#agendaEventDialog").showModal()});
$("#agendaEventForm").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget,d=Object.fromEntries(new FormData(f));state.events.push({id:crypto.randomUUID(),title:String(d.title||"").trim(),date:d.date,month:d.date.slice(0,7),dateLabel:dateBR(d.date),type:d.type||"family",details:String(d.details||"").trim(),createdAt:new Date().toISOString()});agendaMonth=d.date.slice(0,7);agendaSelectedDay=d.date;saveState();f.closest("dialog").close();toast("Compromisso adicionado ao calendário.")});
$("#agendaDayList").addEventListener("click",e=>{const b=e.target.closest("[data-agenda-delete]");if(!b)return;if(!confirm("Excluir este compromisso da agenda?"))return;state.events=state.events.filter(v=>v.id!==b.dataset.agendaDelete);saveState();toast("Compromisso excluído.")});

function render(){
  ensureMonthBills(selectedMonth);
  const ms=state.movements.filter(m=>m.date?.startsWith(selectedMonth));const income=ms.filter(m=>m.type==="receita").reduce((a,m)=>a+m.amount,0);const expense=ms.filter(m=>m.type==="despesa").reduce((a,m)=>a+m.amount,0);
  $("#incomeValue").textContent=money(income);$("#expenseValue").textContent=money(expense);$("#balanceValue").textContent=money(income-expense);$("#countValue").textContent=ms.length;
  $("#familyNameSide").textContent=$("#familyNameCard").textContent=state.familyName;
  updateFamilyPhoto();$("#familyNameCardMirror").textContent=state.familyName;$("#familyNameInput").value=state.familyName;$("#memberNameInput").value=state.memberName;$("#currentMember").textContent=state.memberName;$("#currentMemberMirror").textContent=state.memberName;$("#movementMember").value=$("#billMember").value=$("#goalMember").value=state.memberName;
  const plan=state.monthlyPlans[selectedMonth]||{};const monthBills=state.bills.filter(b=>(b.month||b.due?.slice(0,7))===selectedMonth);const total=monthBills.reduce((a,b)=>a+b.amount,0),paid=monthBills.filter(b=>b.paid).reduce((a,b)=>a+b.amount,0),pending=total-paid;const projected=Number(plan.amount||0)-total;const pct=plan.amount?Math.min(100,total/plan.amount*100):0;
  $("#planMonthTitle").textContent=`Planejamento de ${monthLabel(selectedMonth)}`;$("#plannedIncomeValue").textContent=money(plan.amount||0);$("#plannedIncomeDate").textContent=plan.received?`✅ Recebido${plan.date?` em ${dateBR(plan.date)}`:""}`:plan.date?`Previsto para ${dateBR(plan.date)}`:"Data de recebimento não definida";$("#planIncomeNote").textContent=plan.note||"";$("#markIncomeReceived").textContent=plan.received?"↶ Voltar para previsto":"✓ Marcar recebido";$("#projectedRemainder").textContent=money(projected);$("#plannedBillsValue").textContent=money(total);$("#planBillsCaption").textContent=monthBills.length?`${monthBills.length} compromisso(s) previsto(s)`:"Cadastre suas contas para calcular";$("#commitmentBar").style.width=`${pct}%`;$("#commitmentCaption").textContent=plan.amount?`${pct.toFixed(0)}% do salário previsto já está comprometido.`:"Adicione o salário previsto para acompanhar o comprometimento.";
  const advice=buildMonthlyAdvice(plan,monthBills);
  $("#adviceSubtitle").textContent="Análise de "+monthLabel(selectedMonth);
  $("#adviceContent").innerHTML='<div class="advice-summary '+advice.tone+'"><strong>'+esc(advice.headline)+'</strong><p>'+esc(advice.detail)+'</p></div>'+(advice.items.length?'<div class="advice-items">'+advice.items.map(item=>'<div class="advice-item"><span>'+esc(item.label)+'</span><strong>'+esc(item.value)+'</strong>'+(item.note?'<small>'+esc(item.note)+'</small>':"")+"</div>").join("")+"</div>":"");
  $("#billsMonth").value=selectedMonth;$("#monthBillsTotal").textContent=money(total);$("#monthBillsPaid").textContent=money(paid);$("#monthBillsPending").textContent=money(pending);
  const recent=state.movements.slice(0,5);$("#recentList").innerHTML=recent.length?recent.map(m=>movementHTML(m)).join(""):empty("🧾","Nenhuma movimentação ainda","Quando alguém da família registrar algo, aparecerá aqui.");
  const q=$("#movementSearch")?.value||"";const typ=$("#typeFilter")?.value||"todos";const filtered=state.movements.filter(m=>(typ==="todos"||m.type===typ)&&(`${m.description} ${m.category}`).toLowerCase().includes(q.toLowerCase()));$("#movementList").innerHTML=filtered.length?filtered.map(m=>movementHTML(m,true)).join(""):empty("🧾","Nada encontrado","Adicione um lançamento ou ajuste a busca.");
  const billGroups=[{key:"fixed",title:"Contas fixas",subtitle:"Compromissos recorrentes que sustentam o orçamento.",items:monthBills.filter(b=>(b.kind||"fixed")==="fixed")},{key:"variable",title:"Contas variáveis",subtitle:"Despesas cujo valor pode mudar a cada mês.",items:monthBills.filter(b=>b.kind==="variable")},{key:"installment",title:"Parcelamentos",subtitle:"Compromissos com prazo ou número de parcelas.",items:monthBills.filter(b=>b.kind==="installment")}];
  const billCard=function(b){const last=b.kind==="installment"&&b.installmentTotal&&b.installmentTotal-b.installmentNumber<=2;const cls=b.paid?"is-paid":last?"kind-last":"kind-"+(b.kind||"fixed");const kind=b.kind==="installment"?"Parcela "+b.installmentNumber+"/"+(b.installmentTotal||"?"):b.kind==="variable"?"Variável":"Fixa";const status=b.paid?"Pago":b.due&&b.due<today?"Atrasada":"Pendente";const icon=b.kind==="variable"?"◌":b.kind==="installment"?"▤":"⌂";return '<article class="bill-row '+cls+(b.paid&&b.paidAt&&Date.now()-b.paidAt<1800?" bill-paid-pop":"")+'"><div class="bill-card-icon" aria-hidden="true">'+icon+'</div><div class="movement-main"><strong>'+esc(b.name)+'</strong><div class="bill-meta"><span class="bill-tag">'+kind+'</span><span class="bill-status">'+(b.due?"Vence em "+dateBR(b.due):"Vencimento a confirmar")+" · "+status+'</span></div><small>'+esc(b.member||"Você")+(b.recurring?" · Conta mensal":"")+'</small></div><strong class="movement-amount">'+money(b.amount)+'</strong><div class="bill-actions">'+(b.kind==="variable"?'<button type="button" data-edit-bill="'+b.id+'">Ajustar valor</button>':"")+'<button type="button" data-paid="'+b.id+'">'+(b.paid?"✓ Pago · Desfazer":"Marcar como pago")+'</button></div></article>'};
  $("#billList").innerHTML=monthBills.length?billGroups.map(function(group){const items=group.items.slice().sort((a,b)=>(a.due||"9999").localeCompare(b.due||"9999"));if(!items.length)return "";const amount=items.reduce((sum,b)=>sum+Number(b.amount||0),0),done=items.filter(b=>b.paid).length;const icon=group.key==="fixed"?"⌂":group.key==="variable"?"◌":"▤";return '<section class="bill-group bill-group-'+group.key+'"><header class="bill-group-heading"><span class="bill-group-icon" aria-hidden="true">'+icon+'</span><div><h4>'+group.title+'</h4><p>'+group.subtitle+'</p></div><div class="bill-group-total"><strong>'+money(amount)+'</strong><small>'+done+'/'+items.length+' pagas</small></div></header><div class="bill-group-items">'+items.map(billCard).join("")+'</div></section>'}).join(""):empty("📅","Nenhuma conta neste mês","Adicione aluguel, energia, internet ou outros compromissos.");
  $("#fundList").innerHTML="";renderFundCards();
   const visibleGoals=state.goals;
  $("#goalList").innerHTML=visibleGoals.length?visibleGoals.map(g=>{let p=g.target?Math.min(100,g.saved/g.target*100):0;const theme=g.theme||"other",subtitle=g.target?`${money(g.target)} para realizar`:"Valor a definir";const art={"seed-goal-car":["car",goalArtwork("car")],"seed-goal-nordeste":["nordeste",goalArtwork("nordeste")],"seed-goal-aparecida":["aparecida",goalArtwork("aparecida")],"seed-goal-cecilia":["birthday",goalArtwork("birthday")],"seed-goal-christmas":["christmas",goalArtwork("christmas")],"seed-goal-reserve":["reserve",goalArtwork("reserve")],"seed-goal-work":["work",goalArtwork("work")],"seed-goal-wardrobe":["wardrobe",goalArtwork("wardrobe")],"seed-goal-wedding":["wedding",goalArtwork("wedding")]}[g.id]||[theme,goalArtwork("work")];const status=Number(g.saved||0)>0?"Em andamento":"Planejada";return `<article class="goal-card goal-art-${art[0]}" data-theme="${esc(theme)}"><button type="button" class="goal-card-button" data-goal-detail="${esc(g.id)}"><div class="goal-card-art"><img class="goal-card-image" src="${art[1]}" alt="Ilustração completa da meta ${esc(g.name)}" loading="lazy" decoding="async"></div><div class="goal-card-content"><div class="goal-card-topline"><span class="goal-status">${status}</span><span class="goal-open-hint">Abrir perfil ↗</span></div><h3 class="goal-card-title">${esc(g.name)}</h3><div class="goal-card-subtitle">${esc(subtitle)}</div><div class="goal-card-footer"><strong>${money(g.saved)} guardados</strong><small>${p.toFixed(0)}% concluído</small></div><div class="progress-track"><div class="progress-fill" style="width:${p}%"></div></div></div></button></article>`}).join(""):empty("🌱","Nenhum projeto por enquanto","Crie uma meta para começar a organizar seus planos.");
  renderAcquisitions();
  $("#receiptList").innerHTML=state.receipts.length?state.receipts.map(r=>`<div class="receipt-row"><div class="movement-icon">🧾</div><div class="movement-main"><strong>${esc(r.name)}</strong><small>${dateBR(r.date)} · ${esc(r.status)}</small></div></div>`).join(""):empty("🛍️","Nenhuma nota adicionada","Suas compras aparecerão aqui.");
   renderAgenda();
   renderMarket();
}
function renderAcquisitions(){
 const items=Array.isArray(state.acquisitions)?state.acquisitions:[],active=items.filter(x=>!["Comprada","Desistimos"].includes(x.status));
 $("#acquisitionCount").textContent=String(active.length);$("#acquisitionTotal").textContent=money(active.reduce((s,x)=>s+Number(x.estimated||0),0));$("#acquisitionReserved").textContent=money(active.reduce((s,x)=>s+Number(x.reserved||0),0));
 $("#acquisitionList").innerHTML=items.length?items.slice().sort((a,b)=>({"Alta":0,"Média":1,"Baixa":2}[a.priority]??3)-({"Alta":0,"Média":1,"Baixa":2}[b.priority]??3)).map(x=>{const est=Number(x.estimated||0),res=Number(x.reserved||0),pct=est?Math.min(100,res/est*100):0,img=x.image?'<img src="'+esc(x.image)+'" alt="Referência de '+esc(x.name)+'">':'<span class="acquisition-art-fallback">✦</span>';return '<article class="acquisition-card '+(x.status==="Comprada"?'is-bought':'')+'"><button type="button" class="acquisition-card-open" data-acquisition-detail="'+esc(x.id)+'"><div class="acquisition-image">'+img+'</div><div class="acquisition-card-body"><div class="acquisition-card-top"><span class="acquisition-category">'+esc(x.category||"Outros")+'</span><span class="acquisition-priority">'+esc(x.priority||"Média")+'</span></div><h3>'+esc(x.name)+'</h3><p class="acquisition-status">'+esc(x.status||"Desejo")+'</p><strong class="acquisition-price">'+(est?money(est):"Valor a definir")+'</strong><div class="acquisition-progress"><span style="width:'+pct+'%"></span></div><small>'+money(res)+' reservados · '+pct.toFixed(0)+'%</small></div></button></article>'}).join(""):empty("🛍️","Ainda não há aquisições","Adicione os móveis, objetos e produtos que a família pretende comprar.");
}
function openAcquisitionDetail(x){
 const est=Number(x.estimated||0),res=Number(x.reserved||0),pct=est?Math.min(100,res/est*100):0;
 $("#acquisitionDetailTitle").textContent=x.name;
 $("#acquisitionDetailBody").innerHTML='<div class="acquisition-detail-image">'+(x.image?'<img src="'+esc(x.image)+'" alt="Referência de '+esc(x.name)+'">':'<span>✦</span>')+'</div><div class="acquisition-detail-stats"><div><small>Valor estimado</small><strong>'+money(est)+'</strong></div><div><small>Já reservado</small><strong>'+money(res)+'</strong></div></div><div class="acquisition-progress large"><span style="width:'+pct+'%"></span></div><p class="acquisition-detail-progress">'+pct.toFixed(0)+'% do valor planejado · faltam '+money(Math.max(0,est-res))+'</p><div class="acquisition-detail-meta"><span>'+esc(x.category||"Outros")+'</span><span>Prioridade '+esc(x.priority||"Média")+'</span></div>'+(x.foundPrice?'<p class="acquisition-notes">Preço encontrado: <strong>'+money(x.foundPrice)+'</strong></p>':"")+(x.notes?'<p class="acquisition-notes">'+esc(x.notes)+'</p>':"")+(x.productUrl?'<p><a href="'+esc(x.productUrl)+'" target="_blank" rel="noopener">Abrir produto ou referência ↗</a></p>':"")+'<form id="acquisitionUpdateForm" data-acquisition-id="'+esc(x.id)+'"><label>Valor já reservado (R$)<input name="reserved" type="number" min="0" step="0.01" value="'+res+'"></label><label>Status<select name="status">'+["Desejo","Pesquisando preços","Planejando","Juntando dinheiro","Comprada","Desistimos"].map(v=>'<option '+(x.status===v?'selected':'')+'>'+v+'</option>').join("")+'</select></label><div class="dialog-actions"><button class="button secondary" type="button" data-acquisition-delete="'+esc(x.id)+'">Excluir</button><button class="button primary" type="submit">Salvar atualização</button></div></form>';
 $("#acquisitionDetailDialog").showModal();
}
function movementHTML(m,actions=false){return `<div class="movement-row"><div class="movement-icon">${m.type==="receita"?"↗":"↙"}</div><div class="movement-main"><strong>${esc(m.description)}</strong><small>${esc(m.category)} · ${dateBR(m.date)} · ${esc(m.member)}</small></div><strong class="movement-amount ${m.type==="receita"?"positive":"negative"}">${m.type==="receita"?"+":"−"} ${money(m.amount)}</strong>${actions?`<button class="text-button" data-delete="${m.id}" title="Excluir">Excluir</button>`:""}</div>`}
function empty(icon,title,desc){return `<div class="empty-state"><span>${icon}</span><strong>${title}</strong><p>${desc}</p></div>`}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#movementSearch").addEventListener("input",render);$("#typeFilter").addEventListener("change",render);
$("#movementList").addEventListener("click",e=>{const b=e.target.closest("[data-delete]");if(!b)return;if(confirm("Excluir este lançamento?")){state.movements=state.movements.filter(m=>m.id!==b.dataset.delete);saveState();toast("Lançamento excluído.")}});
$("#fundList").addEventListener("click",e=>{const dep=e.target.closest("[data-fund-deposit]");const acc=e.target.closest("[data-fund-account]");const fund=state.funds.find(x=>x.id===(dep?.dataset.fundDeposit||acc?.dataset.fundAccount));if(!fund)return;if(dep){const value=prompt("Quanto você depositou nesta caixinha?","");if(value===null)return;const amount=Number(value.replace(/\./g,"").replace(",","."));if(!Number.isFinite(amount)||amount<=0){toast("Digite um valor válido.");return}fund.saved=Number(fund.saved||0)+amount;fund.status="Depósito confirmado por você";saveState();toast("Depósito registrado no planner. O dinheiro ainda precisa ser transferido no banco.");}else{const bank=prompt("Onde você guardou esse dinheiro? Ex.: Nubank, Mercado Pago, conta corrente…",fund.account||"");if(bank===null)return;fund.account=bank.trim()||"A definir";fund.status="Local informado por você";saveState();toast("Local da caixinha atualizado.");}});
$("#billList").addEventListener("click",e=>{const edit=e.target.closest("[data-edit-bill]");if(edit){const bill=state.bills.find(x=>x.id===edit.dataset.editBill);if(!bill)return;const value=prompt(`Ajustar valor de ${bill.name}:`,String(bill.amount).replace(".",","));if(value===null)return;const amount=Number(value.replace(/\./g,"").replace(",","."));if(!Number.isFinite(amount)||amount<0){toast("Digite um valor válido.");return}bill.amount=amount;saveState();toast("Valor atualizado para este mês.");return}const b=e.target.closest("[data-paid]");if(!b)return;const bill=state.bills.find(x=>x.id===b.dataset.paid);if(bill){bill.paid=!bill.paid;if(bill.paid)bill.paidAt=Date.now();else delete bill.paidAt;saveState();toast(bill.paid?"Conta marcada como paga!":"Pagamento desfeito.")}});
$("#billsMonth").addEventListener("change",e=>{if(e.target.value){selectedMonth=e.target.value;saveState()}});
$("#previousMonth").onclick=()=>{const [y,m]=selectedMonth.split("-").map(Number);selectedMonth=new Date(y,m-2,1).toISOString().slice(0,7);saveState()};
$("#nextMonth").onclick=()=>{const [y,m]=selectedMonth.split("-").map(Number);selectedMonth=new Date(y,m,1).toISOString().slice(0,7);saveState()};
$("#saveFamily").onclick=()=>{state.familyName=$("#familyNameInput").value.trim()||"Nossa família";state.memberName=$("#memberNameInput").value.trim()||"Você";saveState();toast("Informações da família salvas.")};
$("#marketPurchaseForm").elements.date.value=today;
$("#marketAnalysisMonth").value=selectedMonth;
$("#marketAnalysisMonth").addEventListener("change",renderMarket);
$("#marketPurchaseForm").addEventListener("submit",e=>{
  e.preventDefault();const f=new FormData(e.currentTarget);const name=String(f.get("name")||"").trim();const quantity=Number(f.get("quantity")||1);const unitPrice=Number(f.get("unitPrice")||0);
  if(!name||quantity<=0||unitPrice<0){toast("Confira o nome, a quantidade e o preço.");return}
  state.marketPurchases.unshift({id:crypto.randomUUID(),name,brand:String(f.get("brand")||"").trim(),category:String(f.get("category")||"Outros"),store:String(f.get("store")||"").trim(),date:String(f.get("date")||today),quantity,unit:String(f.get("unit")||"un."),unitPrice,total:quantity*unitPrice,createdAt:new Date().toISOString()});
  e.currentTarget.reset();e.currentTarget.elements.date.value=today;saveState();toast("Item e preço registrados no histórico.");
});
$("#marketPlanMonth").value=selectedMonth;
$("#marketPlanMonth").addEventListener("change",renderMarket);
$("#buildShoppingFromHistory").addEventListener("click",()=>{
  const sourceMonth=$("#marketPlanMonth").value||selectedMonth;
  const [y,m]=sourceMonth.split("-").map(Number),dt=new Date(y,m,1),targetMonth=dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0");
  const candidates=new Map();
  (state.shoppingList||[]).filter(i=>(i.month||selectedMonth)===sourceMonth).forEach(i=>{
    const status=i.status||(i.checked?"bought":"need");
    if(!["need","bought"].includes(status))return;
    const key=normalizeMarketName(i.name)+"|"+normalizeMarketName(i.brand)+"|"+(i.unit||"un.");
    candidates.set(key,{name:i.name,brand:i.brand||"",quantity:String(i.quantity||1),unit:i.unit||"un.",reason:status==="need"?"Marcado como necessário em "+monthLabel(sourceMonth):"Comprado durante "+monthLabel(sourceMonth)});
  });
  (state.marketPurchases||[]).filter(p=>(p.date||"").startsWith(sourceMonth)).forEach(p=>{
    const key=normalizeMarketName(p.name)+"|"+normalizeMarketName(p.brand)+"|"+(p.unit||"un.");
    if(!candidates.has(key))candidates.set(key,{name:p.name,brand:p.brand||"",quantity:String(p.quantity||1),unit:p.unit||"un.",reason:"Aparece nas compras de "+monthLabel(sourceMonth)+" — confirme se precisa repor"});
  });
  let added=0;
  candidates.forEach((item,key)=>{
    const exists=state.shoppingList.some(i=>(i.month||selectedMonth)===targetMonth&&(normalizeMarketName(i.name)+"|"+normalizeMarketName(i.brand)+"|"+(i.unit||"un."))===key);
    if(!exists){state.shoppingList.push({id:crypto.randomUUID(),...item,month:targetMonth,status:"suggested",checked:false});added++}
  });
  $("#marketPlanMonth").value=targetMonth;saveState();toast(added?added+" sugestão(ões) para "+monthLabel(targetMonth)+". Revise antes de confirmar!":"Não há novas sugestões para o próximo mês.");
});
$("#shoppingForm").addEventListener("submit",e=>{
  e.preventDefault();const f=new FormData(e.currentTarget);const name=String(f.get("name")||"").trim();if(!name)return;
  state.shoppingList.push({id:crypto.randomUUID(),name,brand:String(f.get("brand")||"").trim(),quantity:String(f.get("quantity")||"1"),unit:String(f.get("unit")||"un."),month:$("#marketPlanMonth").value||selectedMonth,status:"need",checked:false});e.currentTarget.reset();saveState();toast("Item adicionado à lista do mês.");
});
$("#shoppingItems").addEventListener("change",e=>{const input=e.target.closest("[data-shopping-status]");if(!input)return;const item=state.shoppingList.find(x=>x.id===input.dataset.shoppingStatus);if(item){item.status=input.value;item.checked=input.value==="bought";saveState()}});
$("#shoppingItems").addEventListener("click",e=>{const b=e.target.closest("[data-shopping-delete]");if(!b)return;state.shoppingList=state.shoppingList.filter(x=>x.id!==b.dataset.shoppingDelete);saveState();toast("Item removido da lista.")});
$("#marketHistory").addEventListener("click",e=>{const b=e.target.closest("[data-market-delete]");if(!b)return;if(!confirm("Excluir este registro de preço?"))return;state.marketPurchases=state.marketPurchases.filter(x=>x.id!==b.dataset.marketDelete);saveState();toast("Registro excluído.")});

const receiptDiagKey="financeiro2027_receipt_diagnostics";
function recordReceiptDiagnostic(data){
 try{
  const logs=JSON.parse(localStorage.getItem(receiptDiagKey)||"[]");
  logs.push({at:new Date().toISOString(),browser:navigator.userAgent,barcodeDetector:("BarcodeDetector" in window),...data});
  localStorage.setItem(receiptDiagKey,JSON.stringify(logs.slice(-20)));
 }catch(e){console.warn("Não foi possível salvar diagnóstico da nota",e)}
}
function showReceiptDiagnosticButton(){
 $("#receiptLookup").hidden=false;
 const panel=$("#receiptDiagnosticPanel");
 if(panel)panel.hidden=false;
}
function latestReceiptDiagnostic(){
 const logs=JSON.parse(localStorage.getItem(receiptDiagKey)||"[]");
 return JSON.stringify({app:"Financeiro2027",diagnosticos:logs.slice(-5)},null,2);
}
function saveScannedReceipt(url,scanner="entrada manual"){
 let parsed;try{parsed=new URL(url.trim())}catch{recordReceiptDiagnostic({source:scanner,result:"erro",error:"URL inválida",payloadLength:String(url||"").length});throw new Error("Cole um endereço válido do QR Code da nota.")};
 if(parsed.protocol!=="https:"||!/(fazenda|sef|nfce|nfe)/i.test(parsed.hostname)){recordReceiptDiagnostic({source:scanner,result:"bloqueado",host:parsed.hostname,protocol:parsed.protocol,error:"Endereço não reconhecido como consulta oficial"});throw new Error("Por segurança, use o endereço HTTPS oficial que aparece no QR Code da NFC-e.");}
 const params=parsed.searchParams.get("p")||"",key=(params.match(/\d{44}/)||[])[0]||(url.match(/\d{44}/)||[])[0]||"";
 const receipt={id:crypto.randomUUID(),name:"NFC-e "+(key||"identificada"),date:today,status:"QR Code identificado — consulta oficial pendente",qrUrl:parsed.href,accessKey:key,store:"",source:"qrcode",createdAt:new Date().toISOString()};
 state.receipts.unshift(receipt);saveState();
 recordReceiptDiagnostic({source:scanner,result:"qr_lido",host:parsed.hostname,path:parsed.pathname,queryParameters:[...parsed.searchParams.keys()],payloadLength:url.length,accessKeyFound:!!key,accessKeyLast4:key.slice(-4),storeIdentified:false,totalIdentified:false});
 const officialLink=$("#openReceiptOfficial");if(officialLink){officialLink.href=parsed.href;officialLink.hidden=false;}
 $("#receiptStatus").textContent=key?"QR Code lido. Chave de acesso identificada. Abra a consulta oficial para conferir os itens.":"QR Code lido. Abra a consulta oficial para conferir os itens.";
 $("#receiptLookup").hidden=false;$("#receiptLookup").innerHTML='<strong>Nota identificada</strong><p>'+esc(receipt.name)+' · '+(key?"Chave: "+esc(key):"Chave não localizada no formato esperado")+'</p><a class="button secondary" href="'+esc(parsed.href)+'" target="_blank" rel="noopener">Abrir consulta oficial da SEFAZ ↗</a><p class="muted small">A consulta pública pode exibir o DANFE completo. A importação automática dos itens depende de acesso estruturado à consulta, que varia por UF e pode ter proteção contra robôs.</p><button type="button" class="button secondary" id="copyReceiptDiagnostic">Copiar diagnóstico técnico</button><p class="muted small">O relatório fica neste aparelho. Nada é enviado automaticamente.</p>';
 showReceiptDiagnosticButton();
 toast("QR Code identificado.");
}
$("#receiptQrForm").addEventListener("submit",e=>{e.preventDefault();try{saveScannedReceipt($("#receiptQrText").value,"texto colado")}catch(err){toast(err.message)}});
$("#receiptQrImage").addEventListener("change",async e=>{
 const file=e.target.files[0];if(!file)return;
 let bitmap=null,scanner="jsQR multi-pass",attempts=0,raw="",started=performance.now();
 try{
  bitmap=await createImageBitmap(file);
  if("BarcodeDetector" in window){
    scanner="BarcodeDetector nativo";
    const detector=new BarcodeDetector({formats:["qr_code"]}),codes=await detector.detect(bitmap);
    raw=codes[0]?.rawValue||"";
    attempts=1;
  }else{
    const module=await import("https://cdn.jsdelivr.net/npm/jsqr@1.4.0/+esm");
    const decode=module.default||module;
    const maxSide=2200,baseScale=Math.min(1,maxSide/Math.max(bitmap.width,bitmap.height));
    const rotations=[0,Math.PI/2,Math.PI,Math.PI*1.5];
    const renderAndDecode=(angle,scale,mode="color",crop=false)=>{
      const sw=Math.max(1,Math.round(bitmap.width*scale)),sh=Math.max(1,Math.round(bitmap.height*scale));
      const rotated=Math.abs(Math.sin(angle))>0.5;
      const cw=rotated?sh:sw,ch=rotated?sw:sh;
      const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
      canvas.width=cw;canvas.height=ch;ctx.save();ctx.translate(cw/2,ch/2);ctx.rotate(angle);
      const factor=crop?0.78:1;
      ctx.drawImage(bitmap,-sw*factor/2,-sh*factor/2,sw*factor,sh*factor);ctx.restore();
      if(mode==="gray"){
        const frame=ctx.getImageData(0,0,cw,ch),d=frame.data;
        for(let i=0;i<d.length;i+=4){
          const y=(0.299*d[i]+0.587*d[i+1]+0.114*d[i+2]-128)*1.35+128;
          const v=Math.max(0,Math.min(255,y));d[i]=d[i+1]=d[i+2]=v;
        }
        ctx.putImageData(frame,0,0);
      }
      const pixels=ctx.getImageData(0,0,cw,ch);
      attempts++;
      return decode(pixels.data,cw,ch,{inversionAttempts:"attemptBoth"})?.data||"";
    };
    for(const scale of [baseScale,Math.min(1,1600/Math.max(bitmap.width,bitmap.height))]){
      for(const angle of rotations){raw=renderAndDecode(angle,scale);if(raw)break}
      if(raw)break;
    }
    if(!raw){
      const scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
      for(const angle of rotations){raw=renderAndDecode(angle,scale,"gray");if(raw)break}
    }
    if(!raw){
      const scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
      for(const angle of [0,Math.PI/2,Math.PI,Math.PI*1.5]){raw=renderAndDecode(angle,scale,"color",true);if(raw)break}
    }
  }
  if(!raw)throw new Error("Não encontrei o QR Code após "+attempts+" tentativas de leitura. A imagem foi carregada, mas o código não foi decodificado.");
  recordReceiptDiagnostic({source:"imagem",scanner,result:"qr_detectado",payloadLength:raw.length,attempts,imageWidth:bitmap.width,imageHeight:bitmap.height,durationMs:Math.round(performance.now()-started)});
  $("#receiptQrText").value=raw;saveScannedReceipt(raw,scanner);
 }catch(err){
  recordReceiptDiagnostic({source:"imagem",scanner,result:"erro",error:String(err?.message||err),fileType:file.type,fileSize:file.size,imageWidth:bitmap?.width||null,imageHeight:bitmap?.height||null,attempts,durationMs:Math.round(performance.now()-started)});
  $("#receiptStatus").textContent=err.message||"Não foi possível ler a imagem.";
  $("#receiptLookup").hidden=false;$("#receiptLookup").innerHTML='<p>Não foi possível concluir a leitura. O diagnóstico técnico foi salvo neste aparelho.</p>';showReceiptDiagnosticButton();
 }finally{if(bitmap)bitmap.close();e.target.value=""}
});
$("#receiptDiagnosticPanel").addEventListener("click",async e=>{
 if(e.target.closest("#copyReceiptDiagnostic")){
  try{await navigator.clipboard.writeText(latestReceiptDiagnostic());toast("Diagnóstico copiado. Cole aqui na conversa.");}
  catch{toast("Não foi possível copiar. Tente novamente pelo Safari.");}
 }
});
$("#receiptFile").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;state.receipts.unshift({id:crypto.randomUUID(),name:file.name,date:today,status:"Arquivo selecionado — leitura ainda não processada",size:file.size,source:"file"});saveState();$("#receiptStatus").textContent="Arquivo selecionado. A leitura de foto/PDF ainda precisa do processamento de imagem; nada foi importado automaticamente.";toast("Arquivo adicionado à fila.");});
$("#exportData").onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="backup-planner-familiar.json";a.click();URL.revokeObjectURL(a.href);toast("Backup exportado.")};
$("#importData").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!data||!Array.isArray(data.movements)||!Array.isArray(data.bills)||!Array.isArray(data.goals))throw Error();if(!confirm("Importar este backup e substituir os dados atuais deste navegador?"))return;state={...blankState(),...data};saveState();toast("Backup importado.")}catch{toast("Não foi possível importar. Verifique o arquivo.")}e.target.value=""});
$("#clearData").onclick=()=>{if(!confirm("Isso apagará os dados salvos neste navegador. Exporte um backup antes. Continuar?"))return;state=blankState();saveState();toast("Dados locais apagados.")};

function updateGreeting(){const h=new Date().getHours();const period=h>=5&&h<12?"Bom dia":h>=12&&h<18?"Boa tarde":"Boa noite";const family=(state.familyName||"").trim();const greetingName=!family||/^nossa família$/i.test(family)?"família Ferreira":family;$("#pageTitle").textContent=period+", "+greetingName+"!";$("#todayLabel").textContent="PLANEJAMENTO FAMILIAR"}
function updateFamilyPhoto(){const photo=state.familyPhoto||"";["#profilePhoto","#sidebarFamilyPhoto","#profileDialogPhoto"].forEach(sel=>{const img=$(sel);if(!img)return;img.src=photo;img.hidden=!photo});$("#profileFallback").hidden=!!photo;$("#sidebarFamilyFallback").hidden=!!photo;$("#profileDialogFallback").hidden=!!photo;$("#profileDialogFamilyName").textContent=state.familyName||"Nossa família";$("#profileButton").setAttribute("aria-label",photo?"Abrir opções da foto da família":"Abrir opções da família")}
$("#profileButton").addEventListener("click",()=>$("#profileDialog").showModal());
$("#changeFamilyPhotoButton").addEventListener("click",()=>{ $("#profileDialog").close(); $("#familyPhotoInput").click(); });
$("#familyPhotoInput").addEventListener("change",e=>{const file=e.target.files?.[0];if(!file)return;if(!file.type.startsWith("image/")){toast("Escolha uma imagem da galeria.");e.target.value="";return}if(file.size>15*1024*1024){toast("A imagem precisa ter até 15 MB.");e.target.value="";return}const reader=new FileReader();reader.onload=()=>{const source=new Image();source.onload=()=>{const max=640,scale=Math.min(1,max/Math.max(source.width,source.height));const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(source.width*scale));canvas.height=Math.max(1,Math.round(source.height*scale));const ctx=canvas.getContext("2d");ctx.drawImage(source,0,0,canvas.width,canvas.height);state.familyPhoto=canvas.toDataURL("image/jpeg",0.78);saveState();toast("Foto da família atualizada!")};source.onerror=()=>toast("Não foi possível abrir essa imagem.");source.src=reader.result};reader.onerror=()=>toast("Não foi possível ler a imagem.");reader.readAsDataURL(file);e.target.value=""});
updateGreeting();setInterval(()=>{if($("#view-inicio").classList.contains("active"))updateGreeting()},60000);
$("#todayLabel").textContent=new Intl.DateTimeFormat("pt-BR",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date()).toUpperCase();
function connection(){const on=navigator.onLine;$("#connectionPill").textContent=on?"● Conectado":"● Offline";$("#profileConnectionDot").style.background=on?"#8aaf8d":"#d9a75d";$("#syncDot").style.background=on?"#8aaf8d":"#d9a75d";if(!on){$("#syncText").textContent="Trabalhando offline";$("#syncDetail").textContent="Dados salvos neste dispositivo"}}window.addEventListener("online",connection);window.addEventListener("offline",connection);
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
render();connection();
