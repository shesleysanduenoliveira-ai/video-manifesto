# Motor: para mudar o movimento

| Arquivo do projeto | O que faz |
|---|---|
| `roteiro.js` | Textos, cores, música. Comece e, se der, termine aqui |
| `cena.js` | As cenas, os sons e em que batida cada uma cai |
| `motor.js` | Fundos, texto, personagem, objetos, faíscas |
| `som.py` | Música e efeitos |
| `manifesto.mjs` | Comandos |

Cada quadro é uma função do tempo: `render(t)` desenha o instante `t`, sem depender do anterior. Não use `Math.random()` nem relógio; para algo que pareça aleatório, use `hash(n)`.

## Tempo
- `T`: tempo da cena, em segundos. `TOTAL`: duração do vídeo.
- `CORTES`: `[batida da música, tempo da cena]`. Para uma cena durar mais, aumente a distância entre as batidas. `trechos`, no roteiro, segue as mesmas batidas.
- `SONS`: `[tempo da cena, nome, volume]`. Nomes: `impacto coracao roda tecla clique pop ding alerta pouso vento corte fecha sobe conta agua brilho luzes`.

## Peças
| Peça | Uso |
|---|---|
| `S(a,b)` | Vai de 0 a 1 entre os tempos a e b |
| `E(a,d)` | O mesmo, começando rápido e parando macio |
| `mola(x)` | Entrada com balanço |
| `io(x)`, `inn(x)`, `out(x)`, `lp(a,b,x)` | Suavizar e misturar |
| `txt(texto,x,y,{sz,w,k,ak,t0,t1})` | Texto palavra por palavra, de `t0` a `t1` |
| `fundo(modo,A,B)` | 0 líquido, 1 onda, 3 vidro, 4 céu, 5 fios, 6 farol, 7 horizonte, 9 cortina, 10 palco na água |
| `chapado(cor)` | Fundo liso |
| `personagem(x,y,tamanho,{olha,pisca,giro,am,rot,dentro})` | O personagem. `am` achata, `giro` vira |
| `obj(nome,x,y,tamanho)` | Objeto 3D de `img/obj`. Até 300 px |
| `foto(nome,x,y,raio)` | Foto em círculo. Antes, `carregar(['nome.jpg'])` em `preparar()` |
| `faisca(x,y,t,n,v)` | Faíscas |

Cores: `PRETO CREME COR LUZ BRILHO FUNDA SOMBRA MEIO APAGADO`, todas calculadas a partir do roteiro. Não escreva código de cor na cena.

## Personagem próprio
- **Mais simples:** PNG quadrado com fundo transparente em `img/`, e `personagem: { imagem: 'nome.png' }`. Ele se move, achata e gira, mas não pisca, e o texto dentro do corpo pede uma área lisa e escura.
- **Completo:** redesenhe a função `personagem` em `motor.js` e a forma `OLHOS`, que é o que acende no escuro na virada.

## Mais objetos 3D
Fluent Emoji, da Microsoft, licença MIT: https://github.com/microsoft/fluentui-emoji (pasta `3D`). Salve como `img/obj/nome_3d.png` e use `obj('nome', ...)`. Não misture com outro estilo.

## Vertical (1080x1920)
Não é só girar a tela. Em `cena.js`, mude `iniciar(1920,1080)` para `iniciar(1080,1920)`, troque o centro (960,540) por (540,960) e refaça as cenas largas: barras em duas fileiras, equipe em 2 por 2, objetos em volta mais altos, letreiro em até 960 px. Troque também a largura em `manifesto.mjs` e deixe livres os 230 px de baixo, que as redes cobrem. Confira tudo de novo na folha.
