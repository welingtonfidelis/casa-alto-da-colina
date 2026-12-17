/* Projeto elétrico da Casa Alto da Colina: dados usados pela planta elétrica (eletrica.html) e pela camada Elétrica do modelo 3D (index.html).
   Coordenadas x/z em px da prancha, como no modelo (118,5 px = 1 m; x cresce para a direita de quem olha da rua, z cresce para a rua); alturas em m.
   Ideia da distribuição: o quadro sobe pelo centro do hall até a laje; por cima da laje os eletrodutos vão até o centro de cada cômodo, descem
   numa caixa no entreforro (entre a laje e o gesso) e dali seguem pelo entreforro até as luminárias e até a ponta dos eletrodutos das paredes,
   que ficam dentro do gesso e descem até as tomadas e interruptores. */
(function(){
const S=118.5, CX=681, CZ=1390.5;
const X=p=>(p-CX)/S, Z=p=>(p-CZ)/S, PX=x=>x*S+CX, PZ=z=>z*S+CZ;
const H=3.5, HS=4.5, FORRO=0.20;                 // pé-direito da laje (sala 4,50) e altura do entreforro
const LY=H+0.13, LYS=HS+0.13;                     // eixo dos eletrodutos apoiados sobre a laje
const FRONT=Z(2723)+3.0, xL=X(90)-0.015, xR=xL+10;

/* ---------- grupos, circuitos e comandos ---------- */
const GRUPOS={
  ilum:{n:'Iluminação',cor:'#e3a008'},
  tug:{n:'Tomadas de uso geral',cor:'#2b7bd6'},
  tue:{n:'Uso específico (chuveiros e aparelhos)',cor:'#d2432c'},
  ac:{n:'Ar-condicionado',cor:'#12a094'},
  res:{n:'Reserva',cor:'#7d8790'},
  dados:{n:'Rede e câmeras (tubulação seca)',cor:'#7a5bd0'}
};
// dr: grupo do DR de 30 mA (1 cozinha e serviço, 2 quartos e chuveiro da suíte, 3 sala, externas e chuveiro do banheiro, 4 cooktop)
const CIRC=[
  {n:1, g:'ilum',nome:'Iluminação da sala, do jantar e da cozinha',v:127,fio:'1,5',dj:10},
  {n:2, g:'ilum',nome:'Iluminação do hall, quartos, banheiros, closet e serviço',v:127,fio:'1,5',dj:10},
  {n:3, g:'ilum',nome:'Iluminação da frente: garagem, entrada, fachada e jardim',v:127,fio:'1,5',dj:10,dr:3},
  {n:4, g:'ilum',nome:'Iluminação do corredor lateral, do pátio e dos fundos',v:127,fio:'1,5',dj:10,dr:3},
  {n:5, g:'tug', nome:'Tomadas da cozinha: bancada e coifa',v:127,fio:'2,5',dj:20,dr:1},
  {n:6, g:'tug', nome:'Tomadas da cozinha: geladeira e ilha',v:127,fio:'2,5',dj:20,dr:1},
  {n:7, g:'tug', nome:'Tomadas da área de serviço',v:127,fio:'2,5',dj:20,dr:1},
  {n:8, g:'tug', nome:'Tomadas da sala de estar e do jantar',v:127,fio:'2,5',dj:16,dr:3},
  {n:9, g:'tug', nome:'Tomadas da suíte, do closet e do banheiro da suíte',v:127,fio:'2,5',dj:16,dr:2},
  {n:10,g:'tug', nome:'Tomadas dos dormitórios 2 e 3, do banheiro e do hall',v:127,fio:'2,5',dj:16,dr:2},
  {n:11,g:'tug', nome:'Tomadas do escritório',v:127,fio:'2,5',dj:16,dr:2},
  {n:12,g:'tug', nome:'Tomadas externas: garagem, entrada, corredor, pátio e fundos',v:127,fio:'2,5',dj:20,dr:3},
  {n:13,g:'tue', nome:'Chuveiro da suíte',v:220,fio:'6',dj:40,dr:2},
  {n:14,g:'tue', nome:'Chuveiro do banheiro',v:220,fio:'6',dj:40,dr:3},
  {n:15,g:'tue', nome:'Máquina de lavar',v:127,fio:'2,5',dj:20,dr:1},
  {n:16,g:'tue', nome:'Micro-ondas',v:127,fio:'2,5',dj:20,dr:1},
  {n:17,g:'tue', nome:'Lava-louças',v:127,fio:'2,5',dj:20,dr:1},
  {n:18,g:'tue', nome:'Cooktop de indução (se for a gás, fica de reserva)',v:220,fio:'6',dj:40,dr:4},
  {n:19,g:'ac',  nome:'Ar da sala, 24.000 BTU',v:220,fio:'4',dj:25},
  {n:20,g:'ac',  nome:'Ar da cozinha, 18.000 BTU',v:220,fio:'2,5',dj:20},
  {n:21,g:'ac',  nome:'Ar da suíte, 12.000 BTU',v:220,fio:'2,5',dj:16},
  {n:22,g:'ac',  nome:'Ar do dormitório 2, 12.000 BTU',v:220,fio:'2,5',dj:16},
  {n:23,g:'ac',  nome:'Ar do dormitório 3, 12.000 BTU',v:220,fio:'2,5',dj:16},
  {n:24,g:'ac',  nome:'Ar do escritório, 9.000 BTU',v:220,fio:'2,5',dj:16},
  {n:25,g:'tue', nome:'Motor do portão e interfone',v:127,fio:'2,5',dj:16,dr:3},
  {n:26,g:'res', nome:'Reserva da área gourmet: alimenta um quadro próprio lá',v:220,fio:'10',dj:50,fases:'2F + N + T'},
  {n:27,g:'res', nome:'Reserva para carregador de carro elétrico (só o eletroduto)',v:220,fio:'10',dj:40}
];
// comandos: cada tecla de interruptor (ou sensor) liga um grupo de luzes; as letras saem na ordem desta lista
const CMD=[
  ['et','Spots da sala de estar',1],['etl','LED na pedra da sala',1],['ja','Pendente do jantar',1],['jab','Spots do buffet',1],
  ['co','Spots da cozinha',1],['cop','Pendentes da ilha',1],['col','LED da bancada e da ilha',1],
  ['hl','Spots do hall',2],['hb','Balizadores do hall (sensor)',2],['su','Luz da suíte',2],['sul','LED da cabeceira da suíte',2],
  ['sp1','Pendente da cabeceira (esquerda)',2],['sp2','Pendente da cabeceira (direita)',2],['cl','Spots e LED do closet',2],
  ['bs','Spots do banheiro da suíte',2],['bse','LED do espelho da suíte',2],['es','Luz do escritório',2],['d2','Luz do dormitório 2',2],
  ['ba','Luzes do banheiro',2],['d3','Luz do dormitório 3',2],['as','Luz da área de serviço',2],
  ['fr','Fachada e jardim (fotocélula)',3],['ga','Garagem e entrada',3],['cr','Corredor lateral (sensores)',4],['pa','Pátio',4],['fu','Fundos da lavanderia',4]
].map(([id,n,c],i)=>({id,n,c,l:String.fromCharCode(97+i)}));
const CMDBY={}; CMD.forEach(c=>{CMDBY[c.id]=c;});

/* ---------- cômodos e caixas ---------- */
// c: centro (caixa da descida); r: retângulo do cômodo; g: altura do gesso (ou do forro de madeira)
const COMODOS={
  AS:{n:'Área de serviço',c:[838,164],r:[600,75,1077,253],g:H-FORRO},
  CL:{n:'Closet',c:[746,448],r:[600,271,893,626],g:H-FORRO},
  BS:{n:'Banheiro da suíte',c:[994,448],r:[911,271,1077,626],g:H-FORRO},
  SU:{n:'Suíte',c:[838,820],r:[600,643,1077,997],g:H-FORRO},
  HA:{n:'Hall',c:[654,1388],r:[600,1015,708,1760],g:H-FORRO},
  ES:{n:'Escritório',c:[901,1121],r:[725,1015,1077,1228],g:H-FORRO},
  D2:{n:'Dormitório 2',c:[901,1418],r:[725,1246,1077,1589],g:H-FORRO},
  BA:{n:'Banheiro',c:[901,1683],r:[725,1606,1077,1760],g:H-FORRO},
  D3:{n:'Dormitório 3',c:[838,1937],r:[600,1778,1077,2096],g:H-FORRO},
  CO:{n:'Cozinha',c:[345,1382],r:[107,1110,583,1653],g:H-FORRO},
  JA:{n:'Sala de jantar',c:[345,1842],r:[107,1653,583,2030],g:HS-FORRO,alta:true},
  ET:{n:'Sala de estar',c:[345,2219],r:[107,2030,583,2408],g:HS-FORRO,alta:true},
  GA:{n:'Garagem',c:[928,2418],r:[600,2113,1255,2723],g:H-0.04,madeira:true},
  EN:{n:'Entrada',c:[504,2575],r:[442,2428,583,2723],g:H-0.04,madeira:true},
  FR:{n:'Frente e jardim'},CR:{n:'Corredor lateral'},PA:{n:'Pátio'},FU:{n:'Fundos'}
};
const yBox=k=>COMODOS[k].madeira?COMODOS[k].g+0.02:COMODOS[k].g+0.10; // caixa central no entreforro
// caixas de passagem no chão (enterradas) e a entrada da ilha pelo piso; via: caminho desde a caixa de cima
const CHAO={
  CX1:{n:'Caixa de passagem no jardim da frente',c:[PX(-2.55),PZ(11.0)],via:[[504,2575,yBox('EN')],[452,2431,yBox('EN')],[452,2431,-0.06]]},
  CX2:{n:'Caixa de passagem junto ao portão da garagem',c:[PX(4.55),PZ(12.45)],via:[[928,2418,yBox('GA')],[1250,2690,yBox('GA')],[1250,2690,-0.06]]},
  CX3:{n:'Caixa da reserva da área gourmet',c:[PX(-0.45),PZ(-12.25)],via:[[606,82,LY],[606,56,LY],[606,56,-0.06]],laje:true},
  CX4:{n:'Caixa de passagem no jardim do pátio',c:[PX(-3.2),PZ(-7.0)],via:[[612,668,LY],[581,668,LY],[581,668,-0.06]],laje:true},
  IL:{n:'Entrada da ilha pelo piso',c:[397,1300],via:[[345,1382,yBox('CO')],[581,1235,yBox('CO')],[581,1235,-0.06]],de:'CO'}
};
CHAO.CX1.de='EN'; CHAO.CX2.de='GA';

/* ---------- pontos ---------- */
// t: tipo; c: circuito (0 = rede/sem circuito); f: face da parede ('+x' = a face olha para +x) com x ou z da face; y: altura;
// k: comando (luzes) ou teclas (interruptores); src: de onde vem o ramal (o cômodo, por padrão; 'laje' = desce da laje pela parede)
const P=[]; let R=null;
// interfone: eletroduto seco próprio, separado da energia, do monitor (parede da cozinha junto à passagem do hall) até o módulo no muro,
// subindo até a laje, correndo sobre ela até a frente, descendo pela face do pilar entre a garagem e a entrada e seguindo enterrado
const INTERFONE=[[580,1466,1.62],[580,1466,LY],[620,1466,LY],[620,2727,LY],[591,2727,LY],[591,2727,-0.06],[PX(-0.78),PZ(FRONT),-0.06]];
const room=id=>{R=id;};
const add=o=>{o.r=o.r||R; P.push(o); return o;};
const teto=(t,c,x,z,o)=>add(Object.assign({t,c,x,z},o||{}));
const par=(t,c,f,x,z,y,o)=>add(Object.assign({t,c,f,x,z,y},o||{}));

room('ET');
[[240,2110],[470,2110],[240,2330],[470,2330]].forEach(([x,z])=>teto('spot',1,x,z,{k:'et'}));
teto('led',1,566,1665,{x2:566,z2:2400,k:'etl',nome:'Fita de LED no rasgo do gesso junto à pedra'});
par('int',0,'-z',442,2408,1.10,{k:['et','etl','ja','jab'],nome:'Interruptor da porta de entrada'});
par('int',0,'-z',406,2408,1.10,{k:['fr','ga'],nome:'Interruptor da fachada e da garagem'});
par('tom',8,'+x',107,1952,0.30,{nome:'Tomada do sofá'}); par('tom',8,'+x',107,2332,0.30,{nome:'Tomada do sofá'});
par('tom',8,'-x',577,2125,1.30,{nome:'Tomada da TV'}); par('dados',0,'-x',577,2162,1.30,{nome:'Ponto de TV e rede'});
par('tom',8,'-x',577,2050,0.35,{nome:'Tomada do rack'});
par('tom',8,'-z',140,2408,0.30);
par('ac',19,'+x',107,2141,2.75,{va:2300,btu:'24.000',w:1.10,cond:'ET'});
teto('spot',3,237,2463,{k:'fr',y:HS-0.06,nome:'Spot no beiral, sobre o pano de vidro'});
teto('spot',3,326,2463,{k:'fr',y:HS-0.06,nome:'Spot no beiral, sobre o pano de vidro'});

room('JA');
teto('pend',1,368,1780,{k:'ja',va:20,yb:2.15,nome:'Pendente da mesa de jantar'});
teto('spot',1,185,1730,{k:'jab'}); teto('spot',1,185,1830,{k:'jab'});
par('tom',8,'+x',107,1700,1.00,{nome:'Tomada do buffet'});
par('tom',8,'-x',577,1720,0.30); par('tom',8,'-x',577,1960,0.30);

room('CO');
[1235,1395,1555].forEach(z=>{teto('spot',1,215,z,{k:'co'}); teto('spot',1,510,z,{k:'co'});});
[1265,1350,1435].forEach(z=>teto('pend',1,370,z,{k:'cop',yb:1.64,existe:true,nome:'Pendente da ilha'}));
teto('led',1,147,1212,{x2:147,z2:1572,y:1.50,k:'col',nome:'Fita de LED sob o armário aéreo'});
par('int',0,'-x',583,1490,1.10,{k:['co','cop','col','ja'],nome:'Interruptor da passagem do hall'});
par('int',0,'+z',190,1110,1.10,{k:['co','pa'],nome:'Interruptor da porta do pátio'});
par('tom',5,'+x',107,1240,1.10,{va:600,nome:'Tomada da bancada'}); par('tom',5,'+x',107,1325,1.10,{va:600,nome:'Tomada da bancada'});
par('tom',5,'+x',107,1520,1.10,{va:600,nome:'Tomada da bancada'});
par('tom',5,'+x',107,1435,2.30,{nome:'Tomada da coifa'});
par('tue',18,'+x',107,1435,0.50,{va:7000,sig:'CK',nome:'Cooktop de indução'});
par('tue',16,'+x',107,1562,1.10,{va:1500,sig:'MO',nome:'Micro-ondas'});
par('tom',6,'+z',138,1110,1.95,{va:600,nome:'Tomada da geladeira'});
par('ac',20,'-x',583,1300,2.40,{va:1700,btu:'18.000',cond:'CO'});
par('ifm',25,'-x',583,1460,1.50,{va:30,nome:'Monitor do interfone do portão social, junto à passagem para o hall'});
teto('led',1,401,1215,{x2:401,z2:1486,y:0.84,k:'col',src:'IL',nome:'Fita de LED sob o tampo da ilha'});
teto('tom',6,340,1462,{y:0.92,src:'IL',va:600,nome:'Torre de tomadas no tampo da ilha'});
teto('tue',17,388,1290,{y:0.40,src:'IL',va:1500,sig:'LL',nome:'Lava-louças'});

room('HA');
[1135,1388,1640].forEach(z=>teto('spot',2,654,z,{k:'hl'}));
teto('sens',0,654,1262,{k:'hb',nome:'Sensor de presença dos balizadores (só à noite)'});
[1100,1300,1722].forEach(z=>par('bali',2,'+x',600,z,0.30,{k:'hb',nome:'Balizador de vigia'}));
par('int',0,'-x',708,1560,1.10,{k:['hl'],nome:'Interruptor do hall (paralelo)'});
par('int',0,'+x',600,1045,1.10,{k:['hl'],nome:'Interruptor do hall (paralelo)'});
par('tom',10,'+x',600,1200,0.30);
par('qdc',0,'+x',600,1400,1.10,{w:0.50,h:0.75,nome:'Quadro de distribuição (QDC)'});
par('qdt',0,'+x',600,1702,1.30,{w:0.40,h:0.45,nome:'Quadro de rede, com o roteador'});
par('tom',10,'+x',600,1745,1.45,{nome:'Tomada do roteador'});

room('SU');
teto('luz',2,838,820,{k:'su',nome:'Luminária central'});
teto('led',2,812,988,{x2:996,z2:988,k:'sul',nome:'Fita de LED no rasgo do gesso sobre a cabeceira'});
teto('pend',2,785,967,{k:'sp1',yb:1.05,nome:'Pendente da cabeceira'}); teto('pend',2,1025,967,{k:'sp2',yb:1.05,nome:'Pendente da cabeceira'});
par('int',0,'-z',712,997,1.10,{k:['su','sul'],nome:'Interruptor da porta'});
par('int',0,'-z',750,997,0.85,{k:['su','sp1'],nome:'Interruptor da cabeceira'});
par('int',0,'-z',1058,997,0.85,{k:['sp2'],nome:'Interruptor da cabeceira'});
par('int',0,'+x',600,940,1.10,{k:['pa'],nome:'Interruptor das luzes do pátio'});
par('tom',9,'-z',792,997,0.75,{nome:'Tomada da cabeceira'}); par('tom',9,'-z',1025,997,0.75,{nome:'Tomada da cabeceira'});
par('tom',9,'+z',950,643,1.20,{nome:'Tomada da TV'}); par('dados',0,'+z',985,643,1.20,{nome:'Ponto de TV e rede'});
par('tom',9,'+x',600,968,0.30); par('tom',9,'-x',1077,690,0.30);
par('ac',21,'-x',1077,820,2.40,{va:1150,btu:'12.000'});

room('CL');
teto('spot',2,780,410,{k:'cl'}); teto('spot',2,780,560,{k:'cl'});
teto('led',2,670,345,{x2:670,z2:620,k:'cl',nome:'Fita de LED no rasgo do gesso, na frente do armário'});
teto('led',2,674,342,{x2:888,z2:342,k:'cl',nome:'Fita de LED no rasgo do gesso, na frente do armário'});
par('int',0,'-z',806,626,1.10,{k:['cl']});
par('tom',9,'-x',893,420,0.30);

room('BS');
teto('spot',2,994,340,{k:'bs',nome:'Spot blindado no box'}); teto('spot',2,994,525,{k:'bs'});
teto('led',2,1072,530,{x2:1072,z2:615,y:1.85,k:'bse',nome:'Fita de LED atrás do espelho'});
par('int',0,'+x',911,612,1.10,{k:['bs','bse']});
par('tom',9,'-z',1045,626,1.10,{va:600,nome:'Tomada da bancada'});
par('chu',13,'+z',1045,271,2.20,{va:7500,nome:'Chuveiro'});

room('ES');
teto('luz',2,901,1121,{k:'es',nome:'Painel de LED'});
par('int',0,'+x',725,1106,1.10,{k:['es']});
par('tom',11,'+z',790,1015,0.95,{nome:'Tomada da mesa'}); par('tom',11,'+z',1010,1015,0.95,{nome:'Tomada da mesa'});
par('tom',11,'+z',905,1015,0.30,{nome:'Tomada do computador'}); par('tom',11,'-z',780,1228,0.30);
par('dados',0,'+z',1036,1015,0.95,{nome:'Ponto de rede'});
par('ac',24,'-x',1077,1121,2.40,{va:850,btu:'9.000'});

room('D2');
teto('luz',2,901,1418,{k:'d2'});
par('int',0,'+x',725,1368,1.10,{k:['d2'],nome:'Interruptor da porta (paralelo)'});
par('int',0,'-z',1068,1589,0.85,{k:['d2'],nome:'Interruptor da cabeceira (paralelo)'});
par('tom',10,'-z',805,1589,0.75,{nome:'Tomada da cabeceira'}); par('tom',10,'-z',1040,1589,0.75,{nome:'Tomada da cabeceira'});
par('tom',10,'+x',725,1520,0.30); par('tom',10,'-x',1077,1552,0.30);
par('ac',22,'-x',1077,1418,2.40,{va:1150,btu:'12.000'});

room('BA');
teto('spot',2,870,1660,{k:'ba'}); teto('spot',2,1023,1700,{k:'ba',nome:'Spot blindado no box'});
teto('led',2,742,1755,{x2:853,z2:1755,y:1.80,k:'ba',nome:'Fita de LED sobre o espelho'});
par('int',0,'+x',725,1734,1.10,{k:['ba']});
par('tom',10,'-z',874,1760,1.10,{va:600,nome:'Tomada da bancada'});
par('chu',14,'-z',1023,1760,2.20,{va:7500,nome:'Chuveiro'});

room('D3');
teto('luz',2,838,1937,{k:'d3'});
par('int',0,'+z',709,1778,1.10,{k:['d3'],nome:'Interruptor da porta (paralelo)'});
par('int',0,'-z',1034,2096,0.85,{k:['d3'],nome:'Interruptor da cabeceira (paralelo)'});
par('tom',10,'-z',770,2096,0.75,{nome:'Tomada da cabeceira'}); par('tom',10,'-z',1000,2096,0.75,{nome:'Tomada da cabeceira'});
par('tom',10,'+x',600,2060,0.30); par('tom',10,'-x',1077,2066,0.30);
par('ac',23,'-x',1077,1937,2.40,{va:1150,btu:'12.000'});

room('AS');
teto('luz',2,838,164,{k:'as',nome:'Plafon de LED'});
par('int',0,'+x',600,122,1.10,{k:['as','fu'],nome:'Interruptor da porta (luz e fundos)'});
par('tom',7,'-z',700,253,1.10,{va:600}); par('tom',7,'-z',960,253,1.10,{va:600}); par('tom',7,'-x',1077,200,0.30,{va:600});
par('tue',15,'+z',1036,75,1.20,{va:1500,sig:'ML',nome:'Máquina de lavar'});

room('GA');
[[790,2330],[1065,2330],[790,2560],[1065,2560]].forEach(([x,z])=>teto('spot',3,x,z,{k:'ga',nome:'Spot no forro de madeira'}));
par('aran',3,'+z',770,2113,1.80,{k:'ga',nome:'Arandela na parede de pedra'}); par('aran',3,'+z',985,2113,1.80,{k:'ga',nome:'Arandela na parede de pedra'});
par('aran',3,'-x',1255,2300,1.80,{k:'ga'}); par('aran',3,'-x',1255,2560,1.80,{k:'ga'});
par('int',0,'+z',1105,2113,1.10,{k:['ga','cr'],nome:'Interruptor da porta do corredor'});
par('tom',12,'+z',690,2113,1.10); par('tom',12,'-x',1255,2200,1.10);
par('tue',27,'-x',1255,2440,1.30,{va:7400,sig:'VE',nome:'Carregador de carro elétrico (reserva)'});
par('cam',0,'-x',1255,2700,3.00,{nome:'Câmera da garagem e do portão'});

room('EN');
teto('spot',3,512,2520,{k:'ga',nome:'Spot no forro de madeira'}); teto('spot',3,512,2650,{k:'ga',nome:'Spot no forro de madeira'});
par('tom',12,'+z',440,2428,0.30,{ip:true});
par('cam',0,'+z',478,2428,3.20,{nome:'Câmera da entrada'});

room('FR'); // jardim, muros e portão: pela caixa do jardim (CX1) e pela do portão da garagem (CX2)
[11.90,12.57,13.24,13.91].forEach(z=>teto('led',3,PX(-1.95),PZ(z),{x2:PX(-1.04),z2:PZ(z),y:0.0,k:'fr',src:'CX1',nome:'Fita de LED sob o pisante'}));
[[-4.3,10.4],[-3.1,12.3],[-4.4,13.4]].forEach(([x,z])=>teto('esp',3,PX(x),PZ(z),{y:0.30,k:'fr',src:'CX1'}));
[[-4.6,9.55],[-2.35,9.55]].forEach(([x,z])=>teto('emb',3,PX(x),PZ(z),{y:-0.15,k:'fr',src:'CX1',nome:'Embutido de solo iluminando a fachada'}));
[[-0.84,12.0],[-0.84,13.4]].forEach(([x,z])=>teto('emb',3,PX(x),PZ(z),{y:-0.15,k:'fr',src:'CX1',nome:'Balizador de solo entre o caminho e a entrada de carros'}));
par('aran',3,'+x',PX(xL),PZ(10.8),1.70,{k:'fr',src:'CX1',nome:'Arandela no muro'}); par('aran',3,'+x',PX(xL),PZ(13.2),1.70,{k:'fr',src:'CX1',nome:'Arandela no muro'});
par('aran',3,'+z',PX(-2.55),PZ(FRONT),1.80,{k:'fr',src:'CX1',nome:'Arandela e número da casa, do lado da rua'});
par('aran',3,'-x',PX(xR),PZ(12.6),1.70,{k:'ga',src:'CX2',nome:'Arandela no muro'});
teto('foto',0,PX(4.92),PZ(11.75),{y:2.15,k:'fr',src:'CX2',nome:'Fotocélula com timer'});
par('tue',25,'-x',PX(xR),PZ(13.7),0.50,{va:600,sig:'MP',src:'CX2',nome:'Motor do portão'});
par('ife',0,'+z',PX(-0.78),PZ(FRONT),1.45,{via:INTERFONE,viaNome:'eletroduto seco só do interfone: sai do monitor da cozinha, corre sobre a laje, desce pelo pilar da entrada e vai enterrado até o muro',nome:'Módulo externo do interfone, com câmera, do lado da rua'});
par('fech',0,'-x',PX(-1.04),PZ(FRONT-0.075),1.05,{via:[[PX(-0.78),PZ(FRONT-0.075),1.45],[PX(-0.95),PZ(FRONT-0.075),1.45],[PX(-0.95),PZ(FRONT-0.075),1.05]],
  viaNome:'fio de 12 V pelo muro, desde o módulo do interfone',nome:'Fechadura elétrica do portão social (abre pelo interfone)'});
par('padrao',0,'+z',PX(-3.6),PZ(FRONT),0.95,{w:0.55,h:0.95,nome:'Padrão de entrada da CEMIG, com o medidor virado para a rua'});

room('CR'); // corredor lateral: desce da laje pela parede dos quartos
[5.2,2.4,-0.4,-3.2,-6.0,-8.8].forEach(z=>par('bali',4,'+x',1094,PZ(z),0.30,{k:'cr',src:'laje',nome:'Balizador do corredor'}));
par('sens',0,'+x',1094,PZ(5.7),2.40,{k:'cr',src:'laje',nome:'Sensor de presença do corredor (ponta da garagem)'});
par('sens',0,'+x',1094,PZ(-10.8),2.40,{k:'cr',src:'laje',nome:'Sensor de presença do corredor (ponta dos fundos)'});
par('tom',12,'+x',1094,PZ(0.9),0.40,{src:'laje',ip:true});
par('cam',0,'+x',1094,PZ(5.95),2.90,{src:'laje',nome:'Câmera do corredor'});

room('PA'); // pátio: na parede da cozinha e na da ala, também pela laje
par('aran',4,'-z',PX(-4.75),1093,2.30,{k:'pa',src:'laje'});
[-6.1,-8.0,-10.72].forEach(z=>par('aran',4,'-x',583,PZ(z),2.30,{k:'pa',src:'laje'}));
par('tom',12,'-x',583,PZ(-4.0),0.40,{src:'laje',ip:true});
par('cx',4,'-x',583,PZ(-4.6),3.05,{src:'laje',nome:'Espera para os spots da cobertura do pátio'});
[[-3.6,-8.5],[-4.4,-6.0]].forEach(([x,z])=>teto('esp',4,PX(x),PZ(z),{y:0.30,k:'pa',src:'CX4'}));

room('FU'); // fundos da lavanderia: na parede de trás
par('aran',4,'-z',699,58,2.30,{k:'fu',src:'laje'}); par('aran',4,'-z',989,58,2.30,{k:'fu',src:'laje'});
par('proj',4,'-z',840,58,3.10,{k:'fu',src:'laje',nome:'Projetor de LED com sensor de presença'});
par('tom',12,'-z',1048,58,0.40,{src:'laje',ip:true});
par('cam',0,'-z',1066,58,3.15,{src:'laje',nome:'Câmera dos fundos'});
teto('res',26,CHAO.CX3.c[0],CHAO.CX3.c[1],{y:-0.06,src:'CX3',va:8800,nome:'Reserva da área gourmet: caixa no chão com o cabo enrolado'});

/* ---------- condensadoras ---------- */
// quartos e escritório: na parede do corredor, do outro lado da evaporadora, a 2,40 m; sala e cozinha: sobre a laje da cozinha
const COND={
  SU:{x:1094,z:820,y:2.40,f:'+x'}, ES:{x:1094,z:1121,y:2.40,f:'+x'}, D2:{x:1094,z:1418,y:2.40,f:'+x'}, D3:{x:1094,z:1937,y:2.40,f:'+x'},
  CO:{x:470,z:1585,y:H+0.1,laje:true,via:[[583,1300,2.62],[570,1300,yBox('CO')],[560,1300,yBox('CO')],[560,1300,LY],[470,1585,LY]]},
  ET:{x:250,z:1585,y:H+0.1,laje:true,via:[[107,2141,2.95],[115,2141,yBox('ET')],[130,2141,yBox('ET')],[130,2141,LYS],[130,1670,LYS],[130,1640,LY],[250,1585,LY]]}
};
P.forEach(p=>{if(p.t==='ac'&&!p.cond) p.cond=p.r;});

/* ---------- eletrodutos sobre a laje ---------- */
const REDE=[
  [[654,82,LY],[654,2600,LY]],                                              // espinha sobre o hall, do fundo até a entrada
  [[654,164,LY],[838,164,LY]], [[654,448,LY],[994,448,LY]], [[654,820,LY],[838,820,LY]],
  [[654,1121,LY],[901,1121,LY]], [[654,1418,LY],[901,1418,LY]], [[654,1683,LY],[901,1683,LY]], [[654,1937,LY],[838,1937,LY]],
  [[654,2418,LY],[928,2418,LY]], [[654,2575,LY],[504,2575,LY]], [[654,1382,LY],[345,1382,LY]],
  [[654,1842,LY],[606,1842,LY],[606,1842,LYS],[345,1842,LYS]],              // sobe pela parede alta da sala
  [[654,2219,LY],[606,2219,LY],[606,2219,LYS],[345,2219,LYS]],
  [[654,2060,LY],[1066,2060,LY],[1066,100,LY]],                             // corredor lateral, junto à platibanda
  [[654,1050,LY],[612,1050,LY],[612,100,LY]], [[612,1050,LY],[612,1102,LY],[110,1102,LY]], // pátio: ala e parede da cozinha
  [[654,82,LY],[1050,82,LY]], [[654,82,LY],[606,82,LY]]                     // fundos
];
// alimentador: do padrão, enterrado até a parede da entrada, sobe até a laje e segue com a distribuição até o quadro
const ALIM=[[PX(-3.6),PZ(FRONT)-12,0.95],[PX(-3.6),PZ(FRONT)-12,-0.06],[432,2431,-0.06],[432,2431,LY],[432,2600,LY],[662,2600,LY],[662,1400,LY],[662,1400,yBox('HA')],[606,1400,yBox('HA')],[606,1400,1.85]];
const QDC_SUB=[[606,1400,1.85],[606,1400,yBox('HA')],[654,1388,yBox('HA')],[654,1388,LY]]; // subida do quadro pelo centro do hall
const ESPERA_GOURMET=[[CHAO.CX3.c[0],CHAO.CX3.c[1],-0.06],[PX(-2.5),PZ(-15.0),-0.06]];

/* ---------- geometria dos ramais ---------- */
const FACE={'+x':[1,0],'-x':[-1,0],'+z':[0,1],'-z':[0,-1]};
function noDe(p){ // caixa de onde sai o ramal do ponto
  if(p.via) return {x:p.via[0][0],z:p.via[0][1],y:p.via[0][2],via:true};
  const s=p.src||p.r;
  if(s==='laje') return null;
  if(CHAO[s]) return {x:CHAO[s].c[0],z:CHAO[s].c[1],y:-0.06,chao:true,id:s};
  return {x:COMODOS[s].c[0],z:COMODOS[s].c[1],y:yBox(s),id:s};
}
function segDist(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz; let t=L2?((px-a[0])*dx+(pz-a[1])*dz)/L2:0; t=Math.max(0,Math.min(1,t));
  const x=a[0]+t*dx,z=a[1]+t*dz; return {d:Math.hypot(px-x,pz-z),x,z,y:a[2]+t*(b[2]-a[2])};}
function nearestRede(x,z){let best=null; REDE.forEach(pl=>{for(let i=0;i<pl.length-1;i++){if(pl[i][2]!==pl[i+1][2]) continue; const r=segDist(x,z,pl[i],pl[i+1]); if(!best||r.d<best.d) best=r;}}); return best;}
// caminho 3D do ramal (px, px, m): da caixa até o ponto
const SEM_RAMAL={padrao:1,qdc:1,qdt:1};
function ramal(p){
  if(SEM_RAMAL[p.t]) return null;
  if(p.via) return p.via.concat([[p.x,p.z,p.y]]); // caminho próprio (interfone)
  const n=noDe(p), ex=p.x, ez=p.z;
  if(!n){ // desce da laje pela parede: liga na rede mais perto e desce pela face
    const r=nearestRede(ex,ez); return [[r.x,r.z,r.y],[ex,ez,r.y],[ex,ez,p.y]];
  }
  const y=p.y!==undefined?p.y:(COMODOS[p.r]&&COMODOS[p.r].g);
  if(n.chao) return [[n.x,n.z,n.y],[ex,ez,n.y],[ex,ez,y]];
  return [[n.x,n.z,n.y],[ex,ez,n.y],[ex,ez,y]];
}
P.forEach(p=>{ if(p.y===undefined) p.y=COMODOS[p.r].g; });

/* ---------- potências, letras dos comandos e quadro de cargas ---------- */
const VA_TIPO={luz:24,spot:7,pend:12,aran:12,bali:3,esp:7,emb:7,proj:50,tom:100};
const len=(a,b)=>Math.hypot((b[0]-a[0])/S,(b[1]-a[1])/S,(b[2]||0)-(a[2]||0));
P.forEach((p,i)=>{
  p.id=i;
  if(p.t==='led'){p.m=Math.hypot((p.x2-p.x)/S,(p.z2-p.z)/S); if(p.va===undefined) p.va=Math.round(p.m*10);}
  if(p.va===undefined) p.va=VA_TIPO[p.t]||0;
  if(p.t==='int'||p.t==='sens'||p.t==='foto'){p.c=0; p.circs=[...new Set(p.k.map?p.k.map(k=>CMDBY[k].c):[CMDBY[p.k].c])];}
});
// interruptores em paralelo: o mesmo comando em mais de um lugar
const usos={}; P.filter(p=>p.t==='int').forEach(p=>p.k.forEach(k=>{usos[k]=(usos[k]||0)+1;}));
CMD.forEach(c=>{c.paralelo=(usos[c.id]||0)>1;});

const QUADRO=CIRC.map(c=>{
  const pts=P.filter(p=>p.c===c.n);
  const va=pts.reduce((s,p)=>s+p.va,0);
  return Object.assign({},c,{pontos:pts.length,va,i:va/c.v});
});
// fases: o trifásico 127/220 V é dividido entre A, B e C; os de 220 V ocupam duas fases
(function(){
  const F={A:0,B:0,C:0}, ord=QUADRO.slice().sort((a,b)=>b.va-a.va);
  ord.forEach(c=>{
    if(c.v===220){const pares=[['A','B'],['B','C'],['A','C']]; const best=pares.reduce((m,p)=>(F[p[0]]+F[p[1]]<F[m[0]]+F[m[1]]?p:m));
      c.fase=best.join(''); F[best[0]]+=c.va/2; F[best[1]]+=c.va/2;}
    else{const f=Object.keys(F).reduce((m,k)=>F[k]<F[m]?k:m); c.fase=f; F[f]+=c.va;}
  });
  QUADRO.porFase=F;
})();
QUADRO.total=QUADRO.reduce((s,c)=>s+c.va,0);

// metragens
const M={laje:0,entreforro:0,parede:0,chao:0,alim:0,interfone:0};
REDE.forEach(pl=>{for(let i=0;i<pl.length-1;i++) M.laje+=len(pl[i],pl[i+1]);});
for(let i=0;i<ALIM.length-1;i++) M.alim+=len(ALIM[i],ALIM[i+1]);
P.forEach(p=>{
  const r=ramal(p); if(!r) return; const n=noDe(p);
  if(p.via){for(let i=0;i<r.length-1;i++) M.interfone+=len(r[i],r[i+1]); return;}
  const h=len(r[0],[r[1][0],r[1][1],r[0][2]]), v=Math.abs(r[2][2]-r[1][2]);
  if(!n){M.laje+=h; M.parede+=v;}
  else if(n.chao){M.chao+=h; M.parede+=v;}
  else{M.entreforro+=h; if(p.f) M.parede+=v; else M.entreforro+=v;}
});
Object.values(CHAO).forEach(c=>{const v=c.via.concat([[c.c[0],c.c[1],-0.06]]); for(let i=0;i<v.length-1;i++){const a=v[i],b=v[i+1]; if(a[2]<0&&b[2]<0) M.chao+=len(a,b); else if(a[2]!==b[2]) M.parede+=Math.abs(b[2]-a[2]); else M.entreforro+=len(a,b);}});
M.chao+=len(ESPERA_GOURMET[0],ESPERA_GOURMET[1]);
M.descidas=Object.keys(COMODOS).filter(k=>COMODOS[k].c).length;

window.ELETRICA={S,CX,CZ,X,Z,PX,PZ,H,HS,FORRO,LY,LYS,FRONT,xL,xR,GRUPOS,CIRC,CMD,CMDBY,COMODOS,CHAO,P,COND,REDE,ALIM,QDC_SUB,ESPERA_GOURMET,
  FACE,noDe,ramal,yBox,QUADRO,METROS:M};
})();
