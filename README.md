# Casa Alto da Colina

Modelo 3D interativo da casa do Lote 04 (Jacuí-MG), montado a partir da planta baixa do projeto.

- Modos: casa completa, sem teto e planta (paredes cortadas a 1,20 m)
- Pé-direito de 4,50 m na sala (estar e jantar) e de 3,50 m no resto da casa, cozinha inclusive
- Câmeras: isométrica, de cima e fachada
- Móveis, portas internas e pisos com acabamento (dá para ocultar os móveis no menu)
- Porta sanfonada de vidro da cozinha para o fundo, da parede de 1,00 m à esquerda até a parede dos quartos (3,16 × 2,80 m, sem parede à direita), desenhada fechada; aberta, as 6 folhas de 0,51 m dobram para fora e ficam atrás da parede da esquerda
- Toque num cômodo para ver medidas, área, pé-direito e as cotas das paredes
- Lote de 10 × 36 m com muros e portões na frente e nas laterais; no fundo, alambrado com portão de pedestre para a área verde (dá para ocultar no menu)
- Adicionais em estudo, cada um com liga/desliga em Camadas e visíveis pela câmera Fundos:
  - Pergolado de madeira com vidro na faixa lateral, da cozinha até o fim da casa, passando pela porta-balcão da suíte (deck, espreguiçadeiras, cadeira suspensa, jardim vertical, canteiro e samambaias); dali segue um corredor coberto até o espaço gourmet
  - Pátio aberto para o quintal no mesmo vão do pergolado, entre a cozinha, a suíte e o muro (4,18 × 8,73 m); ligar um desliga o outro. Junto à cozinha, estar de pedra São Tomé com mesa para 4; deck da suíte atrás de um canteiro alto de ráfis que a esconde da cozinha; folhagens na parede cega do closet; caminho de pisantes sobre pedrisco no eixo do caminho do gourmet; jardim de forração com jabuticabeira e banco junto ao muro; muro da divisa a 3 m com trepadeira nesse trecho
    - Cobertura em L no estilo da foto de referência: caixa de chapa preta em volta, telha termoacústica por cima e forro de réguas de freijó por baixo a 3,14 m, vigas pretas transversais a cada 0,70 m e spots de LED quadrados no meio de cada vão, com arandelas pretas nas paredes. Tem 2 m à frente da porta da cozinha (a largura toda do pátio) e 2 m ao longo da ala, da porta da suíte até o fim da área de serviço. Fica presa nas paredes e pendurada por tirantes nos beirais, sem pilar no pátio; a calha corre por dentro da caixa e desce por dois condutores, um no muro e outro no canto da área de serviço. O fim da faixa fica aberto, com a vista livre até o fundo do quintal
    - O vão fica do lado sul da cozinha: em junho só o fundo, junto ao muro, pega sol direto (2 a 3 h por dia), e por isso a jabuticabeira fica ali; a metade da cozinha fica na sombra quase o ano todo
  - Espaço gourmet no canto esquerdo do fundo, com estrutura própria a 1 m do alambrado e aberto para a área verde (churrasqueira, bancada, mesa para 8), com banheiro social no canto da frente
  - Canil no canto direito do fundo, com casinha de 2 baias (3 cães grandes e 1 pequeno), solário cercado e portão no alambrado para a área verde
- Sol e vento (em Camadas, grupo Lote real): sol real do lote por data e hora, com sombras, e rosa dos ventos do local que gira junto com a câmera
  - Orientação tirada de dois pontos do lote: a frente olha para 26,7° (nor-nordeste), o lado dos quartos para 296,7° (oés-noroeste)
  - Vento: reanálise ERA5 de 2016 a 2025; o mais frequente vem do leste e do nordeste, os temporais do oeste e do noroeste
- Projeto elétrico (anteprojeto), com gesso rebaixado e a distribuição por cima da laje:
  - Camada **Elétrica** (em Camadas, grupo Projetos, junto com o botão **Planta elétrica**, que abre a planta 2D): eletrodutos sobre a laje, descida no centro de cada cômodo até uma caixa no entreforro, ramais por cima do gesso até as luzes e até a ponta dos eletrodutos das paredes, tomadas, interruptores, ares com as condensadoras, rotas enterradas e caixas de passagem no jardim, padrão, quadro e a reserva da área gourmet. Ligar a camada passa para o modo Sem teto; no modo Casa ela tira a cobertura e mostra os eletrodutos apoiados na laje. Toque num ponto para ver o circuito (o resto apaga); num interruptor, o que cada tecla liga; numa descida, os pontos que saem dela
  - `eletrica.html`: planta elétrica com legenda, letras dos comandos, corte da distribuição, quadro de cargas com fases e DRs, levantamento de material e notas para o eletricista; imprime em A3
  - Interfone do portão social: monitor na parede da cozinha, junto à passagem para o hall (1,50 m), módulo com câmera no muro ao lado do portão social e fechadura elétrica no portão, com eletroduto seco próprio pela laje, pela face do pilar da entrada e enterrado até o muro
  - Os dados ficam em `eletrica.js` (circuitos, pontos, rede da laje, caixas), usados pelas duas páginas; as suposições a confirmar estão no fim da planta elétrica
- Controles responsivos: barra inferior no celular, painéis laterais em telas grandes (Visualização e Sol e vento à esquerda, Camadas à direita)
  - Os cards contraem e expandem pela seta do cabeçalho, e o navegador lembra como ficaram; no celular contraem as Camadas e o Sol e vento, a barra de baixo fica sempre aberta
- Manete para mover a câmera (toque) ou W A S D / setas; arraste para girar, pinça ou roda para zoom

Páginas em HTML com [three.js](https://threejs.org) carregado por CDN. Para rodar localmente, abra `index.html` (modelo 3D) ou `eletrica.html` (planta elétrica) no navegador.
