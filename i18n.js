/* Textos do Apito do Danx em quatro idiomas. Cada fala é montada só com pedaços que têm gravação. */
(function(){
const D4=['E','F','D','T'];

/* ---------------- português ---------------- */
const pt=(()=>{
  const name={E:'Esquerda',F:'Frente',D:'Direita',T:'Trás'},on={E:'na esquerda',F:'na frente',D:'na direita',T:'atrás'},
    from={E:'da esquerda',F:'da frente',D:'da direita',T:'de trás'},to={E:'para a esquerda',F:'para a frente',D:'para a direita',T:'para trás'},
    ty={carro:{n:'carro',a:'O'},moto:{n:'moto',a:'A'},onibus:{n:'ônibus',a:'O'},amb:{n:'ambulância',a:'A'}};
  const U='zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezesseis dezessete dezoito dezenove'.split(' '),
    DZ=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'],
    CT=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
  const ext=n=>n<20?U[n]:n<100?DZ[n/10|0]+(n%10?' e '+U[n%10]:''):n===100?'cem':CT[n/100|0]+(n%100?' e '+ext(n%100):'');
  const th=m=>m===1?'mil':ext(m)+' mil';
  const L={
    code:'pt',bcp:'pt-BR',tts:'pt-BR',self:'Português',dot:'.',sp:' ',name,on,from,to,ty,
    title:'Apito do Danx',
    spawn:(d,k,fast)=>`${name[d]}, ${ty[k].n}${fast?' correndo':''}.`,
    pedAsk:d=>`Pedestre ${on[d]}. Segure essa rua.`,pedDone:d=>`Pedestre passou ${on[d]}.`,
    faultPed:d=>`Freada! Tinha pedestre ${on[d]}.`,faultTwo:'Freada! Dois ao mesmo tempo no cruzamento.',ambWait:'A ambulância esperou demais.',
    lives:n=>n===2?'Restam duas chances.':n===1?'Resta uma chance.':'Acabaram as chances.',
    ambOwn:d=>`A ambulância ${from[d]} foi sem ordem.`,fastRan:d=>`O carro ${from[d]} passou correndo.`,
    label:d=>`${name[d]}:`,veh:(k,st)=>ty[k].n+(st==='wait'?(ty[k].a==='A'?' parada':' parado'):st==='fast'?' correndo':' chegando'),
    side:(d,vs)=>`${name[d]}: ${vs.join(' e ')}.`,
    pedWait:d=>`Pedestre esperando ${on[d]}.`,pedCross:d=>`Pedestre atravessando ${on[d]}.`,busy:'Tem veículo no cruzamento.',clear:'Cruzamento livre.',
    arm:d=>`Braço ${to[d]}.`,go:d=>`Siga, ${name[d].toLowerCase()}.`,slow:d=>`Devagar, ${name[d].toLowerCase()}.`,
    nobody:d=>`Ninguém ${on[d]}.`,nobodyFast:'Ninguém vem correndo.',
    train:'Treino',level:(i,t)=>`Turno ${i}: ${t}`,
    voiceItem:k=>`Voz ${{gravada:'gravada',natural:'natural',aparelho:'do aparelho'}[k]}, toque para mudar`,
    rhythmItem:r=>`Ritmo ${{calmo:'calmo',normal:'normal',rapido:'rápido'}[r]}, toque para mudar`,
    hintItem:y=>`Falar de que lado vem o carro: ${y?'sim':'não'}, toque para mudar`,
    langItem:'Idioma: Português, toque para mudar',micItem:on=>`Comandar com a voz: ${on?'ligado':'desligado'}, toque para mudar`,
    buttonsMenu:'Menu com botões, para quem enxerga',cont:'Continuar',restartTurn:'Recomeçar o turno',restartTrain:'Recomeçar o treino',home:'Voltar ao início',
    next:i=>`Ir para o turno ${i}`,nextFree:'Ir para o plantão livre',again:'Jogar de novo',againTrain:'Repetir o treino',
    introTouch:'Apito do Danx. Você não precisa procurar botões: a tela inteira é o controle. Deslize o dedo para o lado, no meio da tela, para ouvir as opções. Toque uma vez para escolher.',
    introKeys:'Apito do Danx. Use as setas para ouvir as opções e Enter para escolher.',nowAt:'Agora está em:',start:'Início.',paused:'Pausado.',
    helpKeys:'Use as setas para mudar e Enter para escolher.',helpTouch:'Deslize para mudar, toque para escolher.',
    levels:[['Rua tranquila','Só esquerda e direita, um carro por vez.'],['Quatro lados','Carros e motos de todos os lados.'],
      ['Faixa de pedestre','Escute a bengala e segure aquela rua, nos dois sentidos.'],['Pé na tábua','Quem vem correndo só para depois do silvo longo.'],
      ['Sirene','Ambulância não pode esperar.'],['Plantão livre','Sem fim, cada vez mais rápido.']],
    levelIntro:(i,t,p)=>i<5?`Turno ${i+1}: ${t}. ${p}`:`${t}. ${p}`,
    tut:['Você é o Danx, guarda de trânsito, no meio do cruzamento e virado para a frente. Vem um carro da esquerda.',
      'Os carros param sozinhos na faixa e esperam a sua ordem.','Isso! Um silvo curto, e o carro segue. Agora vem um da direita.',
      'Da frente, a buzina sobe e o som é claro. É uma moto.','De trás, a buzina desce e o motor fica abafado.',
      'Dois carros: um da esquerda e um da frente. Eles não podem passar juntos. Mande um seguir, espere ele atravessar e depois mande o outro.',
      'Último passo. Um carro vem correndo da direita e não consegue parar sozinho. Dê um silvo longo para ele diminuir.',
      'Muito bem, ele diminuiu. Agora mande seguir.','Esse já passou. Vem outro igual.'],
    how:{keys:d=>`Aperte a seta ${{E:'esquerda',D:'direita',F:'para cima',T:'para baixo'}[d]}.`,
      touch:d=>`Deslize o dedo, no meio da tela, ${{E:'para a esquerda',D:'para a direita',F:'para cima',T:'para baixo'}[d]}.`,
      buttons:d=>`Use o botão ${name[d]}, ${{E:'do lado esquerdo da rua',D:'do lado direito da rua',F:'na parte de cima da rua',T:'na parte de baixo da rua'}[d]}.`,
      voice:d=>`Diga: ${name[d].toLowerCase()}.`},
    howSlow:{keys:'Aperte espaço.',touch:'Segure o dedo na tela.',buttons:'Use o botão Devagar, embaixo.',voice:'Diga: devagar.'},
    trainDone:'Treino completo',trainP:'Você já sabe mandar seguir e fazer diminuir.',trainTouch:'Durante o jogo, dois dedos na tela fazem uma pausa e contam quem está em cada lado.',
    won:'Turno completo',freeEnd:'Fim do plantão',lost:'Turno encerrado',
    stars:['Nenhuma estrela: os motoristas precisam da sua ordem.','Uma estrela.','Duas estrelas.','Três estrelas.'],record:'Novo recorde!',
    faults:['Nenhuma freada.','Uma freada.','Duas freadas.','Três freadas.'],own:'Alguns motoristas foram sem a sua ordem.',
    points:n=>{if(n<1000)return ext(n)+' pontos.';const m=n/1000|0,r=n%1000;return th(m)+(r===0?' pontos.':r<100||r%100===0?` e ${ext(r)} pontos.`:` ${ext(r)} pontos.`)},
    pointClips:()=>[...Array(100)].map((_,i)=>ext(i*10)+' pontos.').concat(['pontos.','e'],[...Array(20)].map((_,i)=>th(i+1))),
    go2:'Valendo.',menuOpened:'Menu com botões aberto.',voiceSample:'Esta é a voz do jogo.',narrateMe:'Eu vou narrar o jogo.',
    micOn:'Pode falar: esquerda, direita, frente, trás ou devagar. Use fone de ouvido.',micOff:'Comando de voz desligado.',micNo:'O comando de voz não funciona aqui.',
    /* só na tela ou no leitor de tela */
    readerNarr:'O leitor de tela vai narrar. O ritmo ficou calmo.',readerMode:'Modo leitor de tela. O jogo usa botões grandes e ritmo calmo. Para jogar com gestos, que é mais rápido, há um botão no início do menu.',
    gesReady:'Pronto. Agora desligue o leitor de tela e toque em qualquer lugar, no meio da tela. O jogo vai falar com você.',
    endText:(sc,done,f,own,st,win,rec)=>`${sc} pontos. ${done} ${done===1?'veículo passou':'veículos passaram'}, ${f===0?'nenhuma freada':f===1?'1 freada':f+' freadas'}${own?`, ${own} sem ordem sua`:''}.${win?(st?` ${st} de 3 estrelas.`:' Nenhuma estrela: os motoristas precisam da sua ordem.'):''}${rec?' Novo recorde!':''}`,
    best:(i,s,p)=>`${i<5?`${s} de 3 estrelas, `:''}recorde de ${p} pontos`,
    hudPts:n=>n+' pontos',hudLives:n=>n===1?'1 chance':n+' chances',hudStep:(i,n)=>`Passo ${i} de ${n}`,hudMic:'Microfone ligado',
    ui:{lead:'Um jogo para jogar de ouvido. Escute de que lado vem o carro e aperte a seta daquele lado para ele seguir.',
      pause:'Pausar',status:'Situação',stage:'Cruzamento',dir:d=>`${name[d]}: mandar seguir`,slowBtn:'Devagar',slowAria:'Devagar, um silvo longo para quem vem correndo',
      gest:'Deslize para o lado do carro: ele segue. Segure o dedo: devagar. Um toque: quem está esperando. Dois dedos: pausa.',
      voxTap:'Toque em qualquer lugar',voxSub:'Apito do Danx: o jogo vai falar com você.',voxKeys:'Setas para mudar. Enter para escolher.',voxTouch:'Deslize para mudar. Toque para escolher.',
      bMenu:'Apito do Danx: jogar com leitor de tela',bTrain:'Fazer o treino',bFirst:'Jogar o turno 1',phones:'Use fone de ouvido para sentir os lados. No celular, tire do modo silencioso.',
      bPhones:'Testar o fone e a voz',bGes:'Jogar com gestos, sem leitor de tela',bMicOn:'Ligar o comando de voz',bMicOff:'Desligar o comando de voz',
      whistlesH:'Os apitos',w1a:'Um silvo curto, com a seta',w1b:'Siga: o carro daquele lado passa.',w2a:'Um silvo longo, com o espaço',w2b:'Devagar: segura quem vem correndo.',
      wNote:'Sem apito, o carro para sozinho na faixa e espera a sua ordem.',sidesH:'De que lado vem',
      sideH:{E:'Buzina grave, uma vez',D:'Buzina aguda, uma vez',F:'Buzina que sobe',T:'Buzina que desce, motor abafado'},
      levelsH:'Turnos',settingsH:'Ajustes',langL:'Idioma',narrL:'Quem narra o jogo',narrVoz:'Voz do jogo',narrLeitor:'Meu leitor de tela',
      ctlL:'Como comandar no celular',ctlBot:'Botões grandes',ctlGes:'Tela inteira, sem botões',dicaL:'Falar de que lado vem o carro',yes:'Sim',noDouble:'Não, só pelo som (pontos em dobro)',
      vozL:'Voz do jogo',vGra:'Gravada, ElevenLabs',vNat:'Natural, do Claude',vApa:'Do aparelho, responde mais rápido',
      ritmoL:'Ritmo do trânsito',calm:'Calmo',normal:'Normal',fast:'Rápido',cmdsH:'Comandos',
      cmds:[['Teclado','Seta esquerda, direita, para cima ou para baixo: o carro daquele lado segue. Espaço: silvo longo para quem vem correndo. R conta quem está esperando, P pausa e V liga a voz.'],
        ['Tela inteira','Qualquer ponto da tela serve. Deslize para o lado do carro e ele segue. Segure o dedo para o silvo longo. Um toque conta quem está esperando, e dois dedos pausam. O leitor de tela precisa estar desligado.'],
        ['Botões grandes, bons com leitor de tela','As partes de cima, de baixo, da esquerda e da direita da rua mandam seguir o carro daquele lado. O botão Devagar fica embaixo.'],
        ['Voz','Ligue o comando de voz e diga esquerda, direita, frente, trás ou devagar. Use fone de ouvido para o jogo não ouvir a própria narração.'],
        ['Situação','Congela o trânsito e conta quem está esperando em cada lado. Pode usar quantas vezes quiser.']],
      pausedH:'Jogo pausado',resume:'Continuar',restart:'Recomeçar este turno',quit:'Voltar ao início',againB:'Jogar de novo',homeB:'Voltar ao início'}
  };
  return L})();

/* ---------------- English ---------------- */
const en=(()=>{
  const name={E:'Left',F:'Front',D:'Right',T:'Back'},low={E:'left',F:'front',D:'right',T:'back'},
    on={E:'on the left',F:'in front',D:'on the right',T:'behind'},from={E:'from the left',F:'from the front',D:'from the right',T:'from behind'},
    to={E:'left',F:'ahead',D:'right',T:'back'},ty={carro:{n:'car'},moto:{n:'motorcycle'},onibus:{n:'bus'},amb:{n:'ambulance'}};
  const U='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '),
    TN=['','ten','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  const ext=n=>n===0?'zero':n<100?TN[n/10|0]:`${U[n/100|0]} hundred`+(n%100?' '+TN[(n%100)/10|0]:'');
  const th=m=>`${U[m]} thousand`;
  return{
    code:'en',bcp:'en-US',tts:'en',self:'English',dot:'.',sp:' ',name,on,from,to,ty,title:"Danx's Whistle",
    spawn:(d,k,fast)=>fast?`${name[d]}, speeding car.`:`${name[d]}, ${ty[k].n}.`,
    pedAsk:d=>`Pedestrian ${on[d]}. Hold that street.`,pedDone:d=>`The pedestrian crossed ${on[d]}.`,
    faultPed:d=>`Sudden stop! There was a pedestrian ${on[d]}.`,faultTwo:'Sudden stop! Two at once in the crossing.',ambWait:'The ambulance waited too long.',
    lives:n=>n===2?'Two chances left.':n===1?'One chance left.':'No chances left.',
    ambOwn:d=>`The ambulance ${from[d]} went without your order.`,fastRan:d=>`The car ${from[d]} sped through.`,
    label:d=>`${name[d]}:`,veh:(k,st)=>ty[k].n+(st==='wait'?' stopped':st==='fast'?' speeding':' coming'),
    side:(d,vs)=>`${name[d]}: ${vs.join(' and ')}.`,
    pedWait:d=>`Pedestrian waiting ${on[d]}.`,pedCross:d=>`Pedestrian crossing ${on[d]}.`,busy:'A vehicle is in the crossing.',clear:'The crossing is clear.',
    arm:d=>`Arm pointing ${to[d]}.`,go:d=>`Go, ${low[d]}.`,slow:d=>`Slow down, ${low[d]}.`,nobody:d=>`No one ${on[d]}.`,nobodyFast:'No one is speeding.',
    train:'Training',level:(i,t)=>`Round ${i}: ${t}`,
    voiceItem:k=>`${{gravada:'Recorded',natural:'Natural',aparelho:'Device'}[k]} voice, tap to change`,
    rhythmItem:r=>`${{calmo:'Calm',normal:'Normal',rapido:'Fast'}[r]} traffic, tap to change`,
    hintItem:y=>`Say which side the car comes from: ${y?'yes':'no'}, tap to change`,
    langItem:'Language: English, tap to change',micItem:on=>`Voice commands: ${on?'on':'off'}, tap to change`,
    buttonsMenu:'Button menu, for sighted players',cont:'Continue',restartTurn:'Restart the round',restartTrain:'Restart training',home:'Back to start',
    next:i=>`Go to round ${i}`,nextFree:'Go to the free shift',again:'Play again',againTrain:'Repeat training',
    introTouch:"Danx's Whistle. You don't need to find buttons: the whole screen is the control. Swipe sideways, in the middle of the screen, to hear the options. Tap once to choose.",
    introKeys:"Danx's Whistle. Use the arrow keys to hear the options and Enter to choose.",nowAt:'Now on:',start:'Start.',paused:'Paused.',
    helpKeys:'Use the arrows to change and Enter to choose.',helpTouch:'Swipe to change, tap to choose.',
    levels:[['Quiet street','Only left and right, one car at a time.'],['Four sides','Cars and motorcycles from every side.'],
      ['Crosswalk','Listen for the cane and hold that street, both ways.'],['Pedal to the metal','Speeding cars only stop after the long whistle.'],
      ['Siren',"The ambulance can't wait."],['Free shift','Endless, faster and faster.']],
    levelIntro:(i,t,p)=>i<5?`Round ${i+1}: ${t}. ${p}`:`${t}. ${p}`,
    tut:['You are Danx, a traffic officer, in the middle of the crossing, facing forward. A car is coming from the left.',
      'Cars stop on their own at the line and wait for your order.','Nice! One short whistle, and the car goes. Now one is coming from the right.',
      "From the front, the horn rises and the sound is clear. It's a motorcycle.",'From behind, the horn falls and the engine sounds muffled.',
      "Two cars: one from the left and one from the front. They can't go together. Send one, wait for it to cross, then send the other.",
      "Last step. A car is speeding from the right and can't stop on its own. Give a long whistle to slow it down.",
      'Well done, it slowed down. Now send it through.','That one already passed. Here comes another just like it.'],
    how:{keys:d=>`Press the ${{E:'left',D:'right',F:'up',T:'down'}[d]} arrow.`,touch:d=>`Swipe ${{E:'left',D:'right',F:'up',T:'down'}[d]}, in the middle of the screen.`,
      buttons:d=>`Use the ${name[d]} button, ${{E:'on the left side of the street',D:'on the right side of the street',F:'at the top of the street',T:'at the bottom of the street'}[d]}.`,
      voice:d=>`Say: ${low[d]}.`},
    howSlow:{keys:'Press space.',touch:'Hold your finger on the screen.',buttons:'Use the Slow button, at the bottom.',voice:'Say: slow.'},
    trainDone:'Training complete',trainP:'You now know how to send cars and slow them down.',trainTouch:'During the game, two fingers on the screen pause and tell you who is on each side.',
    won:'Round complete',freeEnd:'End of the free shift',lost:'Round over',
    stars:['No stars: drivers need your orders.','One star.','Two stars.','Three stars.'],record:'New record!',
    faults:['No sudden stops.','One sudden stop.','Two sudden stops.','Three sudden stops.'],own:'Some drivers went without your order.',
    points:n=>{if(n<1000)return ext(n)+' points.';const m=n/1000|0,r=n%1000;return th(m)+(r?' '+ext(r)+' points.':' points.')},
    pointClips:()=>[...Array(100)].map((_,i)=>ext(i*10)+' points.').concat(['points.'],[...Array(20)].map((_,i)=>th(i+1))),
    go2:'Go!',menuOpened:'Button menu open.',voiceSample:"This is the game's voice.",narrateMe:'I will narrate the game.',
    micOn:'You can speak now: left, right, front, back, or slow. Use headphones.',micOff:'Voice commands off.',micNo:"Voice commands don't work here.",
    readerNarr:'Your screen reader will narrate. Traffic is now calm.',readerMode:'Screen reader mode. The game uses big buttons and calm traffic. To play with gestures, which is faster, there is a button at the top of the menu.',
    gesReady:'Ready. Now turn off your screen reader and tap anywhere, in the middle of the screen. The game will talk to you.',
    endText:(sc,done,f,own,st,win,rec)=>`${sc} points. ${done} ${done===1?'vehicle passed':'vehicles passed'}, ${f===0?'no sudden stops':f===1?'1 sudden stop':f+' sudden stops'}${own?`, ${own} without your order`:''}.${win?(st?` ${st} of 3 stars.`:' No stars: drivers need your orders.'):''}${rec?' New record!':''}`,
    best:(i,s,p)=>`${i<5?`${s} of 3 stars, `:''}record ${p} points`,
    hudPts:n=>n+' points',hudLives:n=>n===1?'1 chance':n+' chances',hudStep:(i,n)=>`Step ${i} of ${n}`,hudMic:'Mic on',
    ui:{lead:'A game you play by ear. Listen for which side the car comes from and press the arrow on that side to send it through.',
      pause:'Pause',status:'Status',stage:'Crossing',dir:d=>`${name[d]}: send through`,slowBtn:'Slow',slowAria:'Slow, a long whistle for speeding cars',
      gest:'Swipe toward the car: it goes. Hold your finger: slow. One tap: who is waiting. Two fingers: pause.',
      voxTap:'Tap anywhere',voxSub:"Danx's Whistle: the game will talk to you.",voxKeys:'Arrows to change. Enter to choose.',voxTouch:'Swipe to change. Tap to choose.',
      bMenu:"Danx's Whistle: play with a screen reader",bTrain:'Do the training',bFirst:'Play round 1',phones:'Use headphones to feel the sides. On a phone, turn off silent mode.',
      bPhones:'Test headphones and voice',bGes:'Play with gestures, without a screen reader',bMicOn:'Turn on voice commands',bMicOff:'Turn off voice commands',
      whistlesH:'The whistles',w1a:'One short whistle, with the arrow',w1b:'Go: the car on that side passes.',w2a:'One long whistle, with space',w2b:'Slow: holds back speeding cars.',
      wNote:'Without a whistle, cars stop on their own at the line and wait for your order.',sidesH:'Which side it comes from',
      sideH:{E:'Low horn, once',D:'High horn, once',F:'Rising horn',T:'Falling horn, muffled engine'},
      levelsH:'Rounds',settingsH:'Settings',langL:'Language',narrL:'Who narrates the game',narrVoz:'The game voice',narrLeitor:'My screen reader',
      ctlL:'How to play on a phone',ctlBot:'Big buttons',ctlGes:'Whole screen, no buttons',dicaL:'Say which side the car comes from',yes:'Yes',noDouble:'No, sound only (double points)',
      vozL:'Game voice',vGra:'Recorded, ElevenLabs',vNat:'Natural, by Claude',vApa:'Device voice, responds faster',
      ritmoL:'Traffic pace',calm:'Calm',normal:'Normal',fast:'Fast',cmdsH:'Controls',
      cmds:[['Keyboard','Left, right, up or down arrow: the car on that side goes. Space: long whistle for speeding cars. R tells who is waiting, P pauses and V turns on voice.'],
        ['Whole screen','Any spot on the screen works. Swipe toward the car and it goes. Hold your finger for the long whistle. One tap tells who is waiting, and two fingers pause. Your screen reader must be off.'],
        ['Big buttons, good with a screen reader','The top, bottom, left and right parts of the street send the car on that side. The Slow button is at the bottom.'],
        ['Voice','Turn on voice commands and say left, right, front, back or slow. Use headphones so the game does not hear its own narration.'],
        ['Status','Freezes traffic and tells who is waiting on each side. Use it as often as you like.']],
      pausedH:'Game paused',resume:'Continue',restart:'Restart this round',quit:'Back to start',againB:'Play again',homeB:'Back to start'}
  }})();

/* ---------------- español ---------------- */
const es=(()=>{
  const name={E:'Izquierda',F:'Frente',D:'Derecha',T:'Atrás'},on={E:'a la izquierda',F:'al frente',D:'a la derecha',T:'atrás'},
    from={E:'de la izquierda',F:'del frente',D:'de la derecha',T:'de atrás'},to={E:'la izquierda',F:'el frente',D:'la derecha',T:'atrás'},
    ty={carro:{n:'auto',f:0},moto:{n:'moto',f:1},onibus:{n:'autobús',f:0},amb:{n:'ambulancia',f:1}};
  const U='cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte'.split(' '),
    TN=['','diez','veinte','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'],
    CT=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
  const ext=n=>n===0?'cero':n<100?TN[n/10|0]:n===100?'cien':CT[n/100|0]+(n%100?' '+TN[(n%100)/10|0]:'');
  const th=m=>m===1?'mil':`${U[m]} mil`;
  return{
    code:'es',bcp:'es-419',tts:'es',self:'Español',dot:'.',sp:' ',name,on,from,to,ty,title:'El silbato de Danx',
    spawn:(d,k,fast)=>fast?`${name[d]}, auto a toda velocidad.`:`${name[d]}, ${ty[k].n}.`,
    pedAsk:d=>`Peatón ${on[d]}. Detén esa calle.`,pedDone:d=>`El peatón cruzó ${on[d]}.`,
    faultPed:d=>`¡Frenazo! Había un peatón ${on[d]}.`,faultTwo:'¡Frenazo! Dos a la vez en el cruce.',ambWait:'La ambulancia esperó demasiado.',
    lives:n=>n===2?'Quedan dos oportunidades.':n===1?'Queda una oportunidad.':'Se acabaron las oportunidades.',
    ambOwn:d=>`La ambulancia ${from[d]} pasó sin tu orden.`,fastRan:d=>`El auto ${from[d]} pasó a toda velocidad.`,
    label:d=>`${name[d]}:`,veh:(k,st)=>ty[k].n+(st==='wait'?(ty[k].f?' parada':' parado'):st==='fast'?' a toda velocidad':' llegando'),
    side:(d,vs)=>`${name[d]}: ${vs.join(' y ')}.`,
    pedWait:d=>`Peatón esperando ${on[d]}.`,pedCross:d=>`Peatón cruzando ${on[d]}.`,busy:'Hay un vehículo en el cruce.',clear:'Cruce libre.',
    arm:d=>`Brazo hacia ${to[d]}.`,go:d=>`Siga, ${name[d].toLowerCase()}.`,slow:d=>`Despacio, ${name[d].toLowerCase()}.`,
    nobody:d=>`No hay nadie ${on[d]}.`,nobodyFast:'Nadie viene a toda velocidad.',
    train:'Práctica',level:(i,t)=>`Turno ${i}: ${t}`,
    voiceItem:k=>`Voz ${{gravada:'grabada',natural:'natural',aparelho:'del dispositivo'}[k]}, toca para cambiar`,
    rhythmItem:r=>`Ritmo ${{calmo:'tranquilo',normal:'normal',rapido:'rápido'}[r]}, toca para cambiar`,
    hintItem:y=>`Decir de qué lado viene el auto: ${y?'sí':'no'}, toca para cambiar`,
    langItem:'Idioma: Español, toca para cambiar',micItem:on=>`Mandar con la voz: ${on?'activado':'desactivado'}, toca para cambiar`,
    buttonsMenu:'Menú con botones, para quien ve',cont:'Continuar',restartTurn:'Reiniciar el turno',restartTrain:'Reiniciar la práctica',home:'Volver al inicio',
    next:i=>`Ir al turno ${i}`,nextFree:'Ir al turno libre',again:'Jugar de nuevo',againTrain:'Repetir la práctica',
    introTouch:'El silbato de Danx. No necesitas buscar botones: toda la pantalla es el control. Desliza el dedo hacia un lado, en el centro de la pantalla, para oír las opciones. Toca una vez para elegir.',
    introKeys:'El silbato de Danx. Usa las flechas para oír las opciones y Enter para elegir.',nowAt:'Ahora estás en:',start:'Inicio.',paused:'En pausa.',
    helpKeys:'Usa las flechas para cambiar y Enter para elegir.',helpTouch:'Desliza para cambiar, toca para elegir.',
    levels:[['Calle tranquila','Solo izquierda y derecha, un auto a la vez.'],['Cuatro lados','Autos y motos por todos lados.'],
      ['Paso de peatones','Escucha el bastón y detén esa calle, en los dos sentidos.'],['A fondo','Quien viene a toda velocidad solo para con el silbato largo.'],
      ['Sirena','La ambulancia no puede esperar.'],['Turno libre','Sin fin, cada vez más rápido.']],
    levelIntro:(i,t,p)=>i<5?`Turno ${i+1}: ${t}. ${p}`:`${t}. ${p}`,
    tut:['Eres Danx, agente de tránsito, en medio del cruce y mirando hacia el frente. Viene un auto de la izquierda.',
      'Los autos se detienen solos en la línea y esperan tu orden.','¡Eso! Un silbido corto, y el auto sigue. Ahora viene uno de la derecha.',
      'Del frente, la bocina sube y el sonido es claro. Es una moto.','De atrás, la bocina baja y el motor suena apagado.',
      'Dos autos: uno de la izquierda y uno del frente. No pueden pasar juntos. Manda seguir a uno, espera que cruce y después manda al otro.',
      'Último paso. Un auto viene a toda velocidad de la derecha y no puede frenar solo. Da un silbido largo para que baje la velocidad.',
      'Muy bien, bajó la velocidad. Ahora mándalo seguir.','Ese ya pasó. Viene otro igual.'],
    how:{keys:d=>`Pulsa la flecha ${{E:'izquierda',D:'derecha',F:'hacia arriba',T:'hacia abajo'}[d]}.`,
      touch:d=>`Desliza el dedo, en el centro de la pantalla, ${{E:'hacia la izquierda',D:'hacia la derecha',F:'hacia arriba',T:'hacia abajo'}[d]}.`,
      buttons:d=>`Usa el botón ${name[d]}, ${{E:'del lado izquierdo de la calle',D:'del lado derecho de la calle',F:'en la parte de arriba de la calle',T:'en la parte de abajo de la calle'}[d]}.`,
      voice:d=>`Di: ${name[d].toLowerCase()}.`},
    howSlow:{keys:'Pulsa espacio.',touch:'Mantén el dedo en la pantalla.',buttons:'Usa el botón Despacio, abajo.',voice:'Di: despacio.'},
    trainDone:'Práctica completa',trainP:'Ya sabes mandar seguir y hacer bajar la velocidad.',trainTouch:'Durante el juego, dos dedos en la pantalla hacen una pausa y cuentan quién está en cada lado.',
    won:'Turno completo',freeEnd:'Fin del turno libre',lost:'Turno terminado',
    stars:['Ninguna estrella: los conductores necesitan tu orden.','Una estrella.','Dos estrellas.','Tres estrellas.'],record:'¡Nuevo récord!',
    faults:['Ningún frenazo.','Un frenazo.','Dos frenazos.','Tres frenazos.'],own:'Algunos conductores pasaron sin tu orden.',
    points:n=>{if(n<1000)return ext(n)+' puntos.';const m=n/1000|0,r=n%1000;return th(m)+(r?' '+ext(r)+' puntos.':' puntos.')},
    pointClips:()=>[...Array(100)].map((_,i)=>ext(i*10)+' puntos.').concat(['puntos.'],[...Array(20)].map((_,i)=>th(i+1))),
    go2:'¡Vamos!',menuOpened:'Menú con botones abierto.',voiceSample:'Esta es la voz del juego.',narrateMe:'Yo voy a narrar el juego.',
    micOn:'Puedes hablar: izquierda, derecha, frente, atrás o despacio. Usa audífonos.',micOff:'Mando por voz desactivado.',micNo:'El mando por voz no funciona aquí.',
    readerNarr:'Tu lector de pantalla va a narrar. El ritmo quedó tranquilo.',readerMode:'Modo lector de pantalla. El juego usa botones grandes y ritmo tranquilo. Para jugar con gestos, que es más rápido, hay un botón al inicio del menú.',
    gesReady:'Listo. Ahora apaga el lector de pantalla y toca en cualquier lugar, en el centro de la pantalla. El juego te va a hablar.',
    endText:(sc,done,f,own,st,win,rec)=>`${sc} puntos. ${done} ${done===1?'vehículo pasó':'vehículos pasaron'}, ${f===0?'ningún frenazo':f===1?'1 frenazo':f+' frenazos'}${own?`, ${own} sin tu orden`:''}.${win?(st?` ${st} de 3 estrellas.`:' Ninguna estrella: los conductores necesitan tu orden.'):''}${rec?' ¡Nuevo récord!':''}`,
    best:(i,s,p)=>`${i<5?`${s} de 3 estrellas, `:''}récord de ${p} puntos`,
    hudPts:n=>n+' puntos',hudLives:n=>n===1?'1 oportunidad':n+' oportunidades',hudStep:(i,n)=>`Paso ${i} de ${n}`,hudMic:'Micrófono activado',
    ui:{lead:'Un juego para jugar de oído. Escucha de qué lado viene el auto y pulsa la flecha de ese lado para que siga.',
      pause:'Pausa',status:'Situación',stage:'Cruce',dir:d=>`${name[d]}: mandar seguir`,slowBtn:'Despacio',slowAria:'Despacio, un silbido largo para quien viene rápido',
      gest:'Desliza hacia el lado del auto: sigue. Mantén el dedo: despacio. Un toque: quién está esperando. Dos dedos: pausa.',
      voxTap:'Toca en cualquier lugar',voxSub:'El silbato de Danx: el juego te va a hablar.',voxKeys:'Flechas para cambiar. Enter para elegir.',voxTouch:'Desliza para cambiar. Toca para elegir.',
      bMenu:'El silbato de Danx: jugar con lector de pantalla',bTrain:'Hacer la práctica',bFirst:'Jugar el turno 1',phones:'Usa audífonos para sentir los lados. En el celular, quita el modo silencio.',
      bPhones:'Probar audífonos y voz',bGes:'Jugar con gestos, sin lector de pantalla',bMicOn:'Activar el mando por voz',bMicOff:'Desactivar el mando por voz',
      whistlesH:'Los silbidos',w1a:'Un silbido corto, con la flecha',w1b:'Siga: pasa el auto de ese lado.',w2a:'Un silbido largo, con espacio',w2b:'Despacio: frena a quien viene rápido.',
      wNote:'Sin silbido, el auto se detiene solo en la línea y espera tu orden.',sidesH:'De qué lado viene',
      sideH:{E:'Bocina grave, una vez',D:'Bocina aguda, una vez',F:'Bocina que sube',T:'Bocina que baja, motor apagado'},
      levelsH:'Turnos',settingsH:'Ajustes',langL:'Idioma',narrL:'Quién narra el juego',narrVoz:'La voz del juego',narrLeitor:'Mi lector de pantalla',
      ctlL:'Cómo jugar en el celular',ctlBot:'Botones grandes',ctlGes:'Toda la pantalla, sin botones',dicaL:'Decir de qué lado viene el auto',yes:'Sí',noDouble:'No, solo por el sonido (puntos dobles)',
      vozL:'Voz del juego',vGra:'Grabada, ElevenLabs',vNat:'Natural, de Claude',vApa:'Del dispositivo, responde más rápido',
      ritmoL:'Ritmo del tránsito',calm:'Tranquilo',normal:'Normal',fast:'Rápido',cmdsH:'Controles',
      cmds:[['Teclado','Flecha izquierda, derecha, arriba o abajo: sigue el auto de ese lado. Espacio: silbido largo para quien viene rápido. R cuenta quién está esperando, P pausa y V activa la voz.'],
        ['Toda la pantalla','Cualquier punto de la pantalla sirve. Desliza hacia el lado del auto y sigue. Mantén el dedo para el silbido largo. Un toque cuenta quién está esperando, y dos dedos pausan. El lector de pantalla debe estar apagado.'],
        ['Botones grandes, buenos con lector de pantalla','Las partes de arriba, abajo, izquierda y derecha de la calle mandan seguir al auto de ese lado. El botón Despacio está abajo.'],
        ['Voz','Activa el mando por voz y di izquierda, derecha, frente, atrás o despacio. Usa audífonos para que el juego no oiga su propia narración.'],
        ['Situación','Congela el tránsito y cuenta quién está esperando en cada lado. Úsalo cuantas veces quieras.']],
      pausedH:'Juego en pausa',resume:'Continuar',restart:'Reiniciar este turno',quit:'Volver al inicio',againB:'Jugar de nuevo',homeB:'Volver al inicio'}
  }})();

/* ---------------- 中文（普通话） ---------------- */
const zh=(()=>{
  const name={E:'左边',F:'前面',D:'右边',T:'后面'},ty={carro:{n:'汽车'},moto:{n:'摩托车'},onibus:{n:'公交车'},amb:{n:'救护车'}};
  const CN='零一二三四五六七八九'.split(''),CNN=['','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十'];
  const two=d=>d===2?'两':CN[d];
  const ext=r=>{const h=r/100|0,t=(r%100)/10|0;if(r<100)return t===1?'十':CN[t]+'十';return two(h)+'百'+(t?CN[t]+'十':'')};
  const th=m=>m<10?two(m)+'千':m===10?'一万':m<20?'一万'+two(m-10)+'千':'两万';
  return{
    code:'zh',bcp:'zh-CN',tts:'zh',self:'中文',dot:'。',sp:'',name,ty,title:'丹克斯的哨子',
    spawn:(d,k,fast)=>fast?`${name[d]}，超速汽车。`:`${name[d]}，${ty[k].n}。`,
    pedAsk:d=>`${name[d]}有行人。拦住这条路。`,pedDone:d=>`${name[d]}的行人过去了。`,
    faultPed:d=>`急刹车！${name[d]}有行人。`,faultTwo:'急刹车！两辆车同时进了路口。',ambWait:'救护车等太久了。',
    lives:n=>n===2?'还剩两次机会。':n===1?'还剩一次机会。':'机会用完了。',
    ambOwn:d=>`${name[d]}的救护车没等指挥就走了。`,fastRan:d=>`${name[d]}的汽车冲过去了。`,
    label:d=>`${name[d]}：`,veh:(k,st)=>ty[k].n+(st==='wait'?'在等':st==='fast'?'在超速':'开过来'),
    side:(d,vs)=>`${name[d]}：${vs.join('，')}。`,
    pedWait:d=>`${name[d]}有行人在等。`,pedCross:d=>`${name[d]}有行人在过马路。`,busy:'路口里有车。',clear:'路口是空的。',
    arm:d=>`手臂指向${name[d]}。`,go:d=>`${name[d]}，走。`,slow:d=>`${name[d]}，慢点。`,nobody:d=>`${name[d]}没有车。`,nobodyFast:'没有车在超速。',
    train:'练习',level:(i,t)=>`第${CNN[i]}关：${t}`,
    voiceItem:k=>`声音：${{gravada:'录音',natural:'自然',aparelho:'手机自带'}[k]}，点一下切换`,
    rhythmItem:r=>`节奏：${{calmo:'慢',normal:'正常',rapido:'快'}[r]}，点一下切换`,
    hintItem:y=>`说出车从哪边来：${y?'是':'否'}，点一下切换`,
    langItem:'语言：中文，点一下切换',micItem:on=>`用声音指挥：${on?'开':'关'}，点一下切换`,
    buttonsMenu:'按钮菜单，给看得见的人用',cont:'继续',restartTurn:'重新开始这一关',restartTrain:'重新开始练习',home:'回到开头',
    next:i=>`去第${CNN[i]}关`,nextFree:'去自由值班',again:'再玩一次',againTrain:'再练习一次',
    introTouch:'丹克斯的哨子。不用找按钮：整个屏幕都是控制区。在屏幕中间左右滑动，可以听到选项。点一下就能选择。',
    introKeys:'丹克斯的哨子。用方向键听选项，按回车键选择。',nowAt:'现在是：',start:'开头。',paused:'暂停。',
    helpKeys:'用方向键切换，按回车键选择。',helpTouch:'滑动切换，点一下选择。',
    levels:[['安静的街道','只有左边和右边，一次一辆车。'],['四个方向','四面八方都有汽车和摩托车。'],
      ['斑马线','听到盲杖声，就拦住那条路，两个方向都要拦。'],['一脚油门','超速的车只有听到长哨才会停。'],
      ['警笛','救护车不能等。'],['自由值班','没有尽头，越来越快。']],
    levelIntro:(i,t,p)=>i<5?`第${CNN[i+1]}关：${t}。${p}`:`${t}。${p}`,
    tut:['你是丹克斯，一名交警，站在路口中间，面朝前方。左边来了一辆车。','车会自己停在停车线前，等你指挥。',
      '很好！短哨一声，车就走了。现在右边来了一辆。','前面来的车，喇叭声往上升，声音很清楚。这是一辆摩托车。',
      '后面来的车，喇叭声往下降，发动机声音闷闷的。','两辆车：一辆从左边来，一辆从前面来。它们不能一起过。先让一辆走，等它过去，再让另一辆走。',
      '最后一步。右边有一辆车开得很快，自己停不下来。吹一声长哨让它减速。','很好，它慢下来了。现在让它走。','这辆已经过去了。再来一辆一样的。'],
    how:{keys:d=>`按${{E:'左',D:'右',F:'上',T:'下'}[d]}方向键。`,touch:d=>`在屏幕中间，手指向${{E:'左',D:'右',F:'上',T:'下'}[d]}滑。`,
      buttons:d=>`用路${{E:'左侧',D:'右侧',F:'上方',T:'下方'}[d]}的按钮。`,voice:d=>`说：${name[d]}。`},
    howSlow:{keys:'按空格键。',touch:'手指按住屏幕。',buttons:'用下面的慢点按钮。',voice:'说：慢点。'},
    trainDone:'练习完成',trainP:'你已经会让车走，也会让车减速了。',trainTouch:'游戏中，两根手指点屏幕可以暂停，并听到每边有谁在等。',
    won:'这一关完成',freeEnd:'自由值班结束',lost:'这一关结束了',
    stars:['没有星星：司机需要你的指挥。','一颗星。','两颗星。','三颗星。'],record:'新纪录！',
    faults:['没有急刹车。','一次急刹车。','两次急刹车。','三次急刹车。'],own:'有些司机没等你指挥就走了。',
    points:n=>{if(n<1000)return(n===0?'零':ext(n))+'分。';const m=n/1000|0,r=n%1000,t=(r%100)/10|0;
      if(r===0)return th(m)+'分。';if(r<100)return th(m)+'零'+CN[t]+'十分。';return th(m)+(m===10?'零':'')+ext(r)+'分。'},
    pointClips:()=>['零分。',...[...Array(99)].map((_,i)=>ext((i+1)*10)+'分。'),...[...Array(9)].map((_,i)=>'零'+CN[i+1]+'十分。'),'零','分。',...[...Array(20)].map((_,i)=>th(i+1))],
    go2:'开始。',menuOpened:'按钮菜单已打开。',voiceSample:'这是游戏的声音。',narrateMe:'我来讲解游戏。',
    micOn:'可以说话了：左边、右边、前面、后面或者慢点。请戴上耳机。',micOff:'声音指挥已关闭。',micNo:'这里不能用声音指挥。',
    readerNarr:'由你的读屏软件来讲解。节奏已调慢。',readerMode:'读屏模式。游戏使用大按钮和慢节奏。想用手势玩、速度更快的话，菜单开头有一个按钮。',
    gesReady:'好了。现在关掉读屏软件，在屏幕中间随便点一下。游戏会跟你说话。',
    endText:(sc,done,f,own,st,win,rec)=>`${sc}分。通过了${done}辆车，${f===0?'没有急刹车':f+'次急刹车'}${own?`，${own}辆没等你指挥`:''}。${win?(st?`${st}颗星，满分3颗。`:'没有星星：司机需要你的指挥。'):''}${rec?'新纪录！':''}`,
    best:(i,s,p)=>`${i<5?`${s}颗星，`:''}最高${p}分`,
    hudPts:n=>n+'分',hudLives:n=>`${n}次机会`,hudStep:(i,n)=>`第${i}步，共${n}步`,hudMic:'麦克风已开',
    ui:{lead:'一个用耳朵玩的游戏。听车从哪边来，按那一边的方向键让它通过。',
      pause:'暂停',status:'情况',stage:'路口',dir:d=>`${name[d]}：让车走`,slowBtn:'慢点',slowAria:'慢点，长哨让超速的车减速',
      gest:'往车的方向滑：车就走。手指按住：慢点。点一下：谁在等。两根手指：暂停。',
      voxTap:'点屏幕任意位置',voxSub:'丹克斯的哨子：游戏会跟你说话。',voxKeys:'方向键切换，回车键选择。',voxTouch:'滑动切换，点一下选择。',
      bMenu:'丹克斯的哨子：用读屏软件玩',bTrain:'开始练习',bFirst:'玩第一关',phones:'戴上耳机才能分清左右。用手机时，请关掉静音。',
      bPhones:'测试耳机和声音',bGes:'用手势玩，不用读屏软件',bMicOn:'打开声音指挥',bMicOff:'关闭声音指挥',
      whistlesH:'哨声',w1a:'短哨一声，用方向键',w1b:'走：那一边的车通过。',w2a:'长哨一声，用空格键',w2b:'慢点：拦住超速的车。',
      wNote:'不吹哨，车会自己停在停车线前，等你指挥。',sidesH:'车从哪边来',
      sideH:{E:'低音喇叭，一声',D:'高音喇叭，一声',F:'往上升的喇叭',T:'往下降的喇叭，发动机声音闷'},
      levelsH:'关卡',settingsH:'设置',langL:'语言',narrL:'谁来讲解游戏',narrVoz:'游戏的声音',narrLeitor:'我的读屏软件',
      ctlL:'手机上怎么玩',ctlBot:'大按钮',ctlGes:'整个屏幕，没有按钮',dicaL:'说出车从哪边来',yes:'是',noDouble:'否，只听声音（分数加倍）',
      vozL:'游戏的声音',vGra:'录音，ElevenLabs',vNat:'自然声音，Claude',vApa:'手机自带，反应更快',
      ritmoL:'交通节奏',calm:'慢',normal:'正常',fast:'快',cmdsH:'操作',
      cmds:[['键盘','左、右、上、下方向键：那一边的车通过。空格键：长哨，让超速的车减速。R 说出谁在等，P 暂停，V 打开声音指挥。'],
        ['整个屏幕','屏幕上任何地方都可以。往车的方向滑，车就走。手指按住是长哨。点一下说出谁在等，两根手指暂停。读屏软件必须关掉。'],
        ['大按钮，适合读屏软件','路的上、下、左、右四个部分，让那一边的车通过。慢点按钮在下面。'],
        ['声音','打开声音指挥，说左边、右边、前面、后面或者慢点。请戴上耳机，免得游戏听到自己的讲解。'],
        ['情况','让交通暂停，并说出每边有谁在等。想用几次都可以。']],
      pausedH:'游戏已暂停',resume:'继续',restart:'重新开始这一关',quit:'回到开头',againB:'再玩一次',homeB:'回到开头'}
  }})();


/* ---------------- gestos do CTB, ordem de pare e câmera ---------------- */
{
  const n={E:'Esquerda',F:'Frente',D:'Direita',T:'Trás'};
  Object.assign(pt,{
    pare:'Pare! Todos param na faixa.',nobodyStop:'Ninguém chegando.',
    noStop:d=>`O veículo ${pt.from[d]} passou direto. Faltou o pare.`,
    noStopIntro:'Daqui em diante, os carros não param sozinhos. Mande parar com dois silvos breves.',
    howPare:{keys:'Aperte Enter.',touch:'Toque duas vezes rápido na tela.',buttons:'Use o botão Pare, embaixo.',voice:'Diga: pare.',camera:'Levante um braço bem alto, reto, com a palma para a frente.'},
    gSiga:'No CTB, a ordem de seguir é um silvo breve, com o braço estendido e o antebraço puxando para trás.',
    gSlow:'A ordem de diminuir é um silvo longo, com o braço estendido subindo e descendo.',
    gPare:'A ordem de parar é dois silvos breves, com o braço levantado e a palma para a frente.',
    gestosItem:'Os gestos do agente, pelo CTB',
    camItem:on=>`Comandar pela câmera: ${on?'ligado':'desligado'}, toque para mudar`,
    camOn:'Câmera ligada. Fique de frente para ela, com os ombros e as mãos aparecendo.',camOff:'Câmera desligada.',camNo:'A câmera não funciona aqui.',
    camLoad:'Preparando a câmera.',camSee:'Estou vendo você.',camLost:'Não vejo você. Fique de frente para a câmera.',camHands:'Não vejo suas mãos. Afaste-se um pouco da câmera.',
    camAgain:'Câmera liberada. Ligue de novo para começar.',
    micOn:'Pode falar: esquerda, direita, frente, trás, devagar ou pare. Use fone de ouvido.',
    trainP2:'Você já sabe mandar seguir, diminuir e parar.'});
  pt.how.camera=d=>({E:'Estenda o braço esquerdo para o lado e dobre o antebraço, chamando o carro.',D:'Estenda o braço direito para o lado e dobre o antebraço, chamando o carro.',
    F:'Estenda um braço para a frente, na direção da câmera, e dobre o antebraço para cima, chamando o carro.',T:'Ponha a mão sobre o ombro, com o polegar apontando para trás.'})[d];
  pt.howSlow.camera='Estenda o braço para o lado, com a palma para baixo, e mexa a mão para cima e para baixo.';
  pt.tut.push('Agora vem um carro da esquerda que não vai parar sozinho. Dois silvos breves e o braço levantado mandam parar.','Ele parou na faixa. Agora mande seguir.');
  Object.assign(pt.ui,{w3a:'Dois silvos breves, com Enter',w3b:'Pare: todos param na faixa.',
    wNote:'Nos três primeiros turnos, o carro para sozinho na faixa e espera a sua ordem. Do turno 4 em diante, ele só para com o pare.',
    pareBtn:'Pare',pareAria:'Pare, dois silvos breves para todos',bCamOn:'Ligar a câmera',bCamOff:'Desligar a câmera',hudCam:'Câmera ligada',
    gest:'Deslize para o lado do carro: ele segue. Segure o dedo: devagar. Dois toques rápidos: pare. Um toque: quem está esperando. Dois dedos: pausa.'});
  pt.ui.cmds[0][1]='Seta esquerda, direita, para cima ou para baixo: o carro daquele lado segue. Espaço: silvo longo para quem vem correndo. Enter: pare. R conta quem está esperando, P pausa, V liga a voz e C liga a câmera.';
  pt.ui.cmds[1][1]='Qualquer ponto da tela serve. Deslize para o lado do carro e ele segue. Segure o dedo para o silvo longo e toque duas vezes rápido para o pare. Um toque conta quem está esperando, e dois dedos pausam. O leitor de tela precisa estar desligado.';
  pt.ui.cmds[3][1]='Ligue o comando de voz e diga esquerda, direita, frente, trás, devagar ou pare. Use fone de ouvido para o jogo não ouvir a própria narração.';
  pt.ui.cmds.splice(4,0,['Câmera, com os gestos do CTB','Fique de frente para a câmera. Braço estendido para o lado e antebraço dobrando: siga para aquele lado. Braço para a frente e antebraço subindo: siga, frente. Mão sobre o ombro: siga, trás. Braço estendido subindo e descendo: devagar. Braço levantado: pare.']);

  Object.assign(en,{
    pare:'Stop! Everyone stops at the line.',nobodyStop:'No one is coming.',
    noStop:d=>`The vehicle ${en.from[d]} went straight through. It needed a stop.`,
    noStopIntro:'From here on, cars do not stop by themselves. Give two short whistles to make them stop.',
    howPare:{keys:'Press Enter.',touch:'Tap the screen twice, quickly.',buttons:'Use the Stop button, at the bottom.',voice:'Say: stop.',camera:'Raise one arm straight up, palm forward.'},
    gSiga:'In the Brazilian traffic code, the order to go is one short whistle, with the arm stretched out and the forearm pulling back.',
    gSlow:'The order to slow down is one long whistle, with the arm stretched out, moving up and down.',
    gPare:'The order to stop is two short whistles, with the arm raised and the palm facing forward.',
    gestosItem:'The officer\'s gestures, from the Brazilian traffic code',
    camItem:on=>`Command with the camera: ${on?'on':'off'}, tap to change`,
    camOn:'Camera on. Face it, with your shoulders and hands in view.',camOff:'Camera off.',camNo:'The camera does not work here.',
    camLoad:'Getting the camera ready.',camSee:'I can see you.',camLost:'I cannot see you. Face the camera.',camHands:'I cannot see your hands. Step back a little.',
    camAgain:'Camera allowed. Turn it on again to start.',
    micOn:'You can speak now: left, right, front, back, slow, or stop. Use headphones.',
    trainP2:'You now know how to make cars go, slow down, and stop.'});
  en.how.camera=d=>({E:'Stretch your left arm out to the side, then bend the forearm back, calling the car.',D:'Stretch your right arm out to the side, then bend the forearm back, calling the car.',
    F:'Stretch one arm forward, toward the camera, then bend the forearm up, calling the car.',T:'Put your hand on your shoulder, thumb pointing back.'})[d];
  en.howSlow.camera='Stretch your arm out to the side, palm down, and move your hand up and down.';
  en.tut.push('Now a car is coming from the left, and it will not stop by itself. Two short whistles and a raised arm tell it to stop.','It stopped at the line. Now tell it to go.');
  Object.assign(en.ui,{w3a:'Two short whistles, with Enter',w3b:'Stop: everyone stops at the line.',
    wNote:'In the first three rounds, cars stop at the line by themselves and wait for your order. From round 4 on, they only stop when you order it.',
    pareBtn:'Stop',pareAria:'Stop, two short whistles for everyone',bCamOn:'Turn on the camera',bCamOff:'Turn off the camera',hudCam:'Camera on',
    gest:'Swipe toward the car: it goes. Hold your finger: slow. Two quick taps: stop. One tap: who is waiting. Two fingers: pause.'});
  en.ui.cmds[0][1]='Left, right, up or down arrow: the car on that side goes. Space: long whistle for speeding cars. Enter: stop. R tells you who is waiting, P pauses, V turns on voice and C turns on the camera.';
  en.ui.cmds[1][1]='Any spot on the screen works. Swipe toward the car and it goes. Hold your finger for the long whistle and tap twice quickly to stop. One tap tells you who is waiting, and two fingers pause. The screen reader must be off.';
  en.ui.cmds[3][1]='Turn on voice commands and say left, right, front, back, slow, or stop. Use headphones so the game does not hear its own narration.';
  en.ui.cmds.splice(4,0,['Camera, with the traffic code gestures','Face the camera. Arm out to the side, then bend the forearm: go, that side. Arm forward, then raise the forearm: go, front. Hand on your shoulder: go, back. Arm out, moving up and down: slow. Arm raised: stop.']);

  Object.assign(es,{
    pare:'¡Alto! Todos paran en la línea.',nobodyStop:'No viene nadie.',
    noStop:d=>`El vehículo ${es.from[d]} pasó de largo. Faltó el alto.`,
    noStopIntro:'De aquí en adelante, los autos no se detienen solos. Da dos silbidos cortos para que paren.',
    howPare:{keys:'Pulsa Enter.',touch:'Toca la pantalla dos veces, rápido.',buttons:'Usa el botón Alto, abajo.',voice:'Di: alto.',camera:'Levanta un brazo bien alto, recto, con la palma hacia adelante.'},
    gSiga:'En el código de tránsito de Brasil, la orden de seguir es un silbido corto, con el brazo extendido y el antebrazo tirando hacia atrás.',
    gSlow:'La orden de bajar la velocidad es un silbido largo, con el brazo extendido subiendo y bajando.',
    gPare:'La orden de parar son dos silbidos cortos, con el brazo levantado y la palma hacia adelante.',
    gestosItem:'Los gestos del agente, según el código de tránsito de Brasil',
    camItem:on=>`Mandar con la cámara: ${on?'activado':'desactivado'}, toca para cambiar`,
    camOn:'Cámara encendida. Ponte de frente, con los hombros y las manos a la vista.',camOff:'Cámara apagada.',camNo:'La cámara no funciona aquí.',
    camLoad:'Preparando la cámara.',camSee:'Te estoy viendo.',camLost:'No te veo. Ponte de frente a la cámara.',camHands:'No veo tus manos. Aléjate un poco de la cámara.',
    camAgain:'Cámara permitida. Enciéndela de nuevo para empezar.',
    micOn:'Puedes hablar: izquierda, derecha, frente, atrás, despacio o alto. Usa audífonos.',
    trainP2:'Ya sabes mandar seguir, bajar la velocidad y parar.'});
  es.how.camera=d=>({E:'Extiende el brazo izquierdo hacia el lado y dobla el antebrazo, llamando al auto.',D:'Extiende el brazo derecho hacia el lado y dobla el antebrazo, llamando al auto.',
    F:'Extiende un brazo hacia adelante, hacia la cámara, y dobla el antebrazo hacia arriba, llamando al auto.',T:'Pon la mano sobre el hombro, con el pulgar apuntando hacia atrás.'})[d];
  es.howSlow.camera='Extiende el brazo hacia el lado, con la palma hacia abajo, y mueve la mano hacia arriba y hacia abajo.';
  es.tut.push('Ahora viene un auto de la izquierda que no va a parar solo. Dos silbidos cortos y el brazo levantado mandan parar.','Se detuvo en la línea. Ahora mándalo seguir.');
  Object.assign(es.ui,{w3a:'Dos silbidos cortos, con Enter',w3b:'Alto: todos paran en la línea.',
    wNote:'En los tres primeros turnos, el auto se detiene solo en la línea y espera tu orden. Desde el turno 4, solo se detiene con el alto.',
    pareBtn:'Alto',pareAria:'Alto, dos silbidos cortos para todos',bCamOn:'Encender la cámara',bCamOff:'Apagar la cámara',hudCam:'Cámara encendida',
    gest:'Desliza hacia el lado del auto: sigue. Mantén el dedo: despacio. Dos toques rápidos: alto. Un toque: quién espera. Dos dedos: pausa.'});
  es.ui.cmds[0][1]='Flecha izquierda, derecha, arriba o abajo: sigue el auto de ese lado. Espacio: silbido largo para quien viene a toda velocidad. Enter: alto. R dice quién espera, P pausa, V enciende la voz y C enciende la cámara.';
  es.ui.cmds[1][1]='Sirve cualquier punto de la pantalla. Desliza hacia el lado del auto y sigue. Mantén el dedo para el silbido largo y toca dos veces rápido para el alto. Un toque dice quién espera, y dos dedos pausan. El lector de pantalla debe estar apagado.';
  es.ui.cmds[3][1]='Activa el mando por voz y di izquierda, derecha, frente, atrás, despacio o alto. Usa audífonos para que el juego no oiga su propia narración.';
  es.ui.cmds.splice(4,0,['Cámara, con los gestos del código de tránsito','Ponte de frente a la cámara. Brazo extendido hacia el lado y antebrazo doblándose: siga, ese lado. Brazo hacia adelante y antebrazo subiendo: siga, frente. Mano sobre el hombro: siga, atrás. Brazo extendido subiendo y bajando: despacio. Brazo levantado: alto.']);

  Object.assign(zh,{
    pare:'停！所有车都停在停车线前。',nobodyStop:'没有车开过来。',
    noStop:d=>`${zh.name[d]}的车直接开过去了，你没让它停。`,
    noStopIntro:'从这里开始，车不会自己停下。吹两声短哨，让车停下。',
    howPare:{keys:'按回车键。',touch:'快速点屏幕两下。',buttons:'用下面的停车按钮。',voice:'说：停。',camera:'把一只手臂伸直举高，手掌朝前。'},
    gSiga:'按照巴西交通法规，让车走是一声短哨，手臂伸直，小臂向后拉。',
    gSlow:'让车减速是一声长哨，手臂伸直，上下摆动。',
    gPare:'让车停下是两声短哨，手臂举高，手掌朝前。',
    gestosItem:'交警手势，按照巴西交通法规',
    camItem:on=>`用摄像头指挥：${on?'开':'关'}，点一下切换`,
    camOn:'摄像头已打开。请面对摄像头，让肩膀和双手都在画面里。',camOff:'摄像头已关闭。',camNo:'这里不能用摄像头。',
    camLoad:'正在准备摄像头。',camSee:'我看到你了。',camLost:'看不到你。请面对摄像头。',camHands:'看不到你的手。请往后退一点。',
    camAgain:'摄像头已允许。再打开一次就可以开始。',
    micOn:'可以说话了：左边、右边、前面、后面、慢点或者停。请戴上耳机。',
    trainP2:'你已经会让车走、减速和停下了。'});
  zh.how.camera=d=>({E:'把左臂向旁边伸直，再把小臂向后弯，招呼车过来。',D:'把右臂向旁边伸直，再把小臂向后弯，招呼车过来。',
    F:'把一只手臂向前伸，对着摄像头，再把小臂向上弯，招呼车过来。',T:'把手放在肩膀上，大拇指指向后面。'})[d];
  zh.howSlow.camera='把手臂向旁边伸直，手掌朝下，上下摆动。';
  zh.tut.push('现在左边来了一辆车，它不会自己停下。两声短哨，再举起手臂，就是让车停下。','它停在停车线前了。现在让它走。');
  Object.assign(zh.ui,{w3a:'两声短哨，用回车键',w3b:'停：所有车都停在停车线前。',
    wNote:'前三关，车会自己停在停车线前，等你指挥。从第四关开始，只有你让它停，它才会停。',
    pareBtn:'停',pareAria:'停，两声短哨，让所有车停下',bCamOn:'打开摄像头',bCamOff:'关闭摄像头',hudCam:'摄像头已开',
    gest:'往车的方向滑：车就走。手指按住：慢点。快速点两下：停。点一下：谁在等。两根手指：暂停。'});
  zh.ui.cmds[0][1]='左、右、上、下方向键：那一边的车通过。空格键：长哨，让超速的车减速。回车键：停。R 说出谁在等，P 暂停，V 打开声音指挥，C 打开摄像头。';
  zh.ui.cmds[1][1]='屏幕上任何地方都可以。往车的方向滑，车就走。手指按住是长哨，快速点两下是停。点一下说出谁在等，两根手指暂停。读屏软件必须关掉。';
  zh.ui.cmds[3][1]='打开声音指挥，说左边、右边、前面、后面、慢点或者停。请戴上耳机，免得游戏听到自己的讲解。';
  zh.ui.cmds.splice(4,0,['摄像头，用交通法规的手势','面对摄像头。手臂向旁边伸直，再弯小臂：那一边的车走。手臂向前伸，再把小臂抬起：前面的车走。手放在肩膀上：后面的车走。手臂伸直上下摆动：慢点。手臂举高：停。']);
}

/* ---------------- todas as falas que precisam de gravação, por idioma ---------------- */
function clips(L){
  const K=['carro','moto','onibus','amb'],out=[];const add=(...x)=>out.push(...x);
  for(const d of D4){for(const k of K)add(L.spawn(d,k,false));add(L.spawn(d,'carro',true))}
  for(const d of D4)add(L.pedAsk(d),L.pedDone(d),L.faultPed(d));
  add(L.faultTwo,L.ambWait,L.lives(2),L.lives(1),L.lives(0));
  for(const d of D4)add(L.ambOwn(d),L.fastRan(d),L.label(d));
  for(const k of K)for(const st of ['wait','come'])add(L.veh(k,st)+L.dot);
  add(L.veh('carro','fast')+L.dot);
  const j=L.side('E',['QQ1','QQ2']).match(/QQ1(.*)QQ2/)[1].replace(/[，,]/g,'').trim();if(j)add(j);
  for(const d of D4)add(L.pedWait(d),L.pedCross(d),L.arm(d),L.go(d),L.slow(d),L.nobody(d));
  add(L.busy,L.clear,L.nobodyFast,L.train,...[1,2,3,4,5].map(i=>L.level(i,L.levels[i-1][0])),L.levels[5][0]);
  for(const k of ['gravada','natural','aparelho'])add(L.voiceItem(k));
  for(const r of ['calmo','normal','rapido'])add(L.rhythmItem(r));
  add(L.hintItem(true),L.hintItem(false),L.langItem,L.micItem(true),L.micItem(false),L.buttonsMenu,L.cont,L.restartTurn,L.restartTrain,L.home,
    ...[1,2,3,4,5].map(L.next),L.nextFree,L.again,L.againTrain,L.introTouch,L.introKeys,L.nowAt,L.start,L.paused,L.helpKeys,L.helpTouch,
    ...L.levels.map(l=>l[1]),...L.tut);
  for(const m of ['keys','touch','buttons','voice','camera']){for(const d of D4)add(L.how[m](d));add(L.howSlow[m]);add(L.howPare[m])}
  add(L.trainDone+L.dot,L.trainP,L.trainTouch,L.won+L.dot,L.freeEnd+L.dot,L.lost+L.dot,...L.stars,L.record,...L.faults,L.own,
    ...L.pointClips(),L.go2,L.menuOpened,L.voiceSample,L.narrateMe,L.micOn,L.micOff,L.micNo,
    L.pare,L.nobodyStop,L.noStopIntro,L.gSiga,L.gSlow,L.gPare,L.gestosItem,L.camItem(true),L.camItem(false),L.camOn,L.camOff,L.camNo,
    L.camLoad,L.camSee,L.camLost,L.camHands,L.camAgain,L.trainP2);
  for(const d of D4)add(L.noStop(d));
  return [...new Set(out)];
}
const ALL={pt,en,es,zh};
const g=typeof window!=='undefined'?window:globalThis;
g.APITO_L10N=ALL;g.APITO_CLIPS=clips;
})();
