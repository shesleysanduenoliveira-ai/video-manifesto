# Vídeo manifesto

**Uma skill do Claude Code que transforma a sua marca num vídeo de 44 segundos, com texto, personagem, luz e cortes na batida.**

[![Demonstração: marca fictícia Lume](docs/demo.gif)](docs/demo.mp4)

[Ver a demonstração com som](docs/demo.mp4) · [Ver todas as cenas](docs/cenas.jpg)

Você conversa, aprova o roteiro e recebe o vídeo pronto. Não precisa saber editar nem programar. Tudo roda no seu computador, sem programa de edição e sem cobrança por vídeo, além do seu plano do Claude.

## O que você recebe

- Vídeo em 1920x1080, 60 quadros por segundo, com som em volume de rede social.
- As suas cores, os seus textos e o seu personagem, se tiver um.
- Cortes que se encaixam na música que você escolher.
- Uma batida de hip hop própria, livre para uso comercial.
- Um arco que já vem pensado: a pessoa se reconhece, sente o aperto, vê a virada e termina com o nome da sua marca aceso.

## Instalar

Você precisa do [Claude Code](https://claude.com/claude-code).

### Pelo Claude Code

Digite um comando por vez:

```text
/plugin marketplace add shesleysanduenoliveira-ai/video-manifesto
/plugin install video-manifesto@shesley-oliveira
```

### Pela pasta, no computador

1. Nesta página, clique em **Code** e depois em **Download ZIP**.
2. Extraia numa pasta e abra o terminal dentro dela.
3. Rode o instalador.

Windows:

```powershell
powershell -ExecutionPolicy Bypass -File instalar.ps1
```

Mac ou Linux:

```bash
bash instalar.sh
```

O instalador copia a skill para `.claude/skills/video-manifesto`, na sua pasta de usuário, e confere se o computador tem [Node 22+](https://nodejs.org), [ffmpeg](https://ffmpeg.org), [Google Chrome](https://www.google.com/chrome) e Python com `numpy` e `scipy`. Se faltar algo, ele mostra o comando para instalar.

## Usar

Abra o Claude Code na pasta do seu projeto e peça:

> Crie um vídeo manifesto para a minha marca.

Ele pergunta o que falta, mostra o roteiro numa tabela, espera o seu OK, entrega uma prévia e só então faz o vídeo final.

## Fazer na mão

```bash
node skills/video-manifesto/motor/manifesto.mjs novo meu-video
cd meu-video
node manifesto.mjs quadros   # confere textos e mostra todas as cenas em folha.jpg
node manifesto.mjs previa    # vídeo leve, com som
node manifesto.mjs video     # vídeo final
```

Quase tudo se muda em um arquivo só, o `roteiro.js`:

```js
marca: { nome: 'LUME', descricao: 'Sua agenda com ideias.', assinatura: 'Seu tempo, aceso.' },
cores: { escuro: '#120807', claro: '#faf5ec', base: '#e8431f', luz: '#ffc145', brilho: '#fff0bd' },
abertura: { antes: 'Em', lista: ['janeiro', 'fevereiro'], depois1: ', tudo é plano.', depois2: ', cadê o plano?' },
```

## Entenda por dentro

| Guia | Para quê |
|---|---|
| [Direção](skills/video-manifesto/references/direcao.md) | Escrever cada cena |
| [Música](skills/video-manifesto/references/musica.md) | Trocar a faixa e acertar a batida |
| [Motor](skills/video-manifesto/references/motor.md) | Mudar movimento, personagem e objetos |
| [Problemas](skills/video-manifesto/references/problemas.md) | Resolver erros |

## Limites

- O formato pronto é horizontal. Vertical exige reposicionar as cenas.
- Não tem narração.
- Testado no Windows 11. O código prevê Mac e Linux, mas ainda não foi testado neles. [Conte se funcionou](https://github.com/shesleysanduenoliveira-ai/video-manifesto/issues).

## Licença

Código sob [licença MIT](LICENSE): use, mude e venda os seus vídeos. Fontes e objetos 3D têm licenças próprias, em [CREDITOS.md](CREDITOS.md). "Lume" é uma marca fictícia, criada para a demonstração.

Criado por **Shesley Oliveira** com o Claude Code.
