# Música: cortes na batida

## A referência
O vídeo que deu origem à skill usa **Groovy Hip-Hop Sample Chop | Mellow Chillout**, de Badsovnds, 83,92 bpm:
https://pixabay.com/music/beats-groovy-hip-hop-sample-chop-mellow-chillout-527100/

O arquivo **não vem no pacote**, porque a música é do autor. Conferido em 23/12/2026: uso livre pela licença de conteúdo do Pixabay, mas a faixa está **registrada no Content ID**. O YouTube e outras redes podem gerar um aviso de direitos; guarde o comprovante de download para contestar. Leia a licença antes de usar em campanha paga.

Baixe pela página, ponha em `musica/` e use exatamente isto:

```js
musica: {
  arquivo: 'musica/NOME-DO-ARQUIVO.mp3',
  bpm: 83.92,
  fase: 0.070,
  trechos: [[0, 28, 0, 1], [28, 36, 0, 1.15], [36, 51, 26, 1], [52, null, 44, 1.1]],
},
```

Com `arquivo: null`, o motor usa uma batida de hip hop própria, composta por código e livre para uso comercial.

## Usar outra música
1. A pessoa ouve de 3 a 5 opções e escolhe. Melhor entre **70 e 100 bpm**. Se a faixa tiver 140 a 200, use metade do bpm.
2. Meça: `python grade.py musica/faixa.mp3 90` (o número é o bpm aproximado). Copie `bpm` e `fase` para o roteiro.
3. Veja o mapa: `python secoes.py musica/faixa.mp3 <bpm> <fase>`. Cada linha é um compasso (4 batidas), com o peso de cada faixa de som e os compassos parecidos.
4. Monte os `trechos`: `[batida em que entra, batida em que sai, compasso da música, volume]`.

| Batidas do vídeo | O que procurar na música |
|---|---|
| 0 a 28 | Começo só com melodia; bateria entrando na **batida 8**, junto com o personagem |
| 28 a 36 | Trecho sem bateria: é a conversa |
| 36 a 51 | O trecho mais cheio: é a euforia |
| 51 a 52 | Nada. O silêncio vem antes do letreiro |
| 52 ao fim | O final original da faixa, ou um compasso forte que possa sumir devagar |

5. Rode `node manifesto.mjs som`, e **peça para a pessoa ouvir `som.wav`** antes de renderizar.

A duração acompanha o bpm: 84 dá 43,7 s; 95 dá cerca de 39 s. Abaixo de 1 s por frase ninguém lê, então confira a prévia acima de 95 bpm.

## O que faz funcionar
- O arranjo da música conta a história. Não aumente e abaixe o volume para fingir emoção.
- A cena se ajusta à batida, nunca o contrário (`CORTES`, em `cena.js`).
- Efeitos em 0,30 e música na frente. O volume final é fixo em cerca de -14 LUFS, sem compressão automática, que achataria o silêncio.

## Licença
Confira sempre três coisas na página da faixa: uso comercial, necessidade de crédito e registro no Content ID. Nunca use música tirada de outro vídeo.
