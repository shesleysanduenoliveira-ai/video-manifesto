// ROTEIRO: o único arquivo que você precisa mudar para ter o seu vídeo.
// *palavra* = palavra em destaque, na cor da marca. Frases curtas: de 2 a 5 palavras.
const ROTEIRO = {
  marca: {
    nome: 'LUME',                              // vira o letreiro aceso no final. Melhor com 3 a 7 letras
    descricao: 'Sua agenda com ideias.',       // o que a marca é, embaixo do personagem
    assinatura: 'Seu tempo, aceso.',
    site: 'suamarca.com.br',
  },
  cores: {
    escuro: '#120807',                         // quase preto
    claro:  '#faf5ec',                         // quase branco
    base:   '#e8431f',                         // a cor da marca
    luz:    '#ffc145',                         // a versão acesa dela
    brilho: '#fff0bd',                         // o ponto mais claro da luz
  },
  personagem: { imagem: null },                // ou 'personagem.png' (fundo transparente, dentro de img/)
  musica: {
    arquivo: null,                             // null = batida própria do pacote. Ou 'musica/sua-musica.mp3'
    bpm: 83.92,                                // use o número exato que o grade.py mostrar
    fase: 0,                                   // segundo em que cai a primeira batida
    // [batida em que entra no vídeo, batida em que sai, compasso da música, volume]
    trechos: [[0, 28, 0, 1], [28, 36, 0, 1.15], [36, 51, 26, 1], [52, null, 44, 1.1]],
  },

  // 1. RECONHECIMENTO: uma frase que muda uma palavra
  abertura: {
    antes: 'Em',
    lista: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    depois1: ', tudo é plano.',
    depois2: ', cadê o plano?',
  },
  // 2. APERTO: tela preta, batimento
  aperto: { inicio: 'Dessa vez,', fim: '*ele* *fica* *aceso.*' },

  // 4. PROVA: três coisas concretas que a marca faz
  prova1: {                                    // 12 barras. A 4ª é a fraca; as frases passam pela 3ª, 4ª e 5ª
    texto: 'Mostra os seus 12 meses.',
    alta: 'março *está* *livre*',
    baixa: 'abril *aperta*',
    conclusao: 'você já sabe *hoje.*',
    barras: [150, 175, 205, 62, 150, 190, 215, 180, 200, 225, 205, 245],
  },
  prova2: {                                    // um papel que se rasga e vira gráfico
    texto: 'Lê a sua semana.',
    titulo: 'SEMANA', subtitulo: 'para onde foi o tempo',
    itens: [['E-mails', 6], ['Projetos', 9], ['Reuniões', 18], ['Imprevistos', 7]],
    destaque: 2,                               // qual item cresce no gráfico (começa em 0)
    formato: '{v} h',                          // ou 'R$ {v}', '{v} kg', '{v}%'
    resultado: '*18* *h* em reunião.',         // tem que bater com o item em destaque
  },
  prova3: { pergunta: 'Férias em julho?', resposta: 'Dá.', como: 'A gente guarda a *data.*', objetos: ['airplane', 'luggage'] },

  // 5. ACOLHIMENTO: uma conversa de verdade
  conversa: {
    campo: 'Escreva o que mudou',
    mensagem: 'A reunião atrasou',
    resposta: 'Então a gente refaz o dia.',
    equipe: [['Bia', 'avisa o cliente'], ['Téo', 'move a tarefa'], ['Lia', 'guarda o almoço'], ['Noa', 'confere tudo']],
    botao: 'Confirmar',
  },
  // 6. EUFORIA: um grito de duas palavras e quatro desejos
  euforia: {
    grito: ['VIVA', 'MAIS'],
    palavras: ['Casa.', 'Viagem.', 'Corrida.', 'Música.'],
    objetos: ['running_shoe', 'airplane', 'camera', 'luggage', 'bicycle', 'ring', 'guitar', 'graduation_cap'],
    par: 'running_shoe',                       // o objeto que aparece dos dois lados na 3ª palavra
  },
  // 7. GRANDEZA: a régua, a frase e o letreiro que vira o nome da marca
  grandeza: {
    lista: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
    frase: 'O ano todo aceso.',
    antes: '365',                              // o que está escrito no letreiro antes de virar o nome
  },
};
