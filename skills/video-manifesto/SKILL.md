---
name: video-manifesto
description: Cria um vídeo manifesto de marca de cerca de 44 segundos, em 1080p e 60 quadros por segundo, sem narração, com texto curto, personagem, luz, hip hop e cortes na batida, do aperto até o nome da marca aceso. Use quando a pessoa pedir "vídeo manifesto", "vídeo de lançamento", "vídeo de impacto da marca", "motion com texto na batida", "vídeo animado sem narração", ou quiser adaptar, trocar a música ou renderizar um projeto criado por esta skill.
---
# Vídeo manifesto

Uma marca, 13 cenas, um arco: **reconhecimento → aperto → virada → prova → acolhimento → euforia → grandeza**. Quem conduz é a música, e os cortes caem na batida.

O motor está em `motor/`, ao lado deste arquivo. Nunca edite essa pasta: crie um projeto a partir dela.

Fale com a pessoa no idioma dela e sem jargão. Ela pode nunca ter aberto um terminal: rode os comandos você mesmo.

## Passos

### 1. Conferir o computador
`node <pasta desta skill>/motor/manifesto.mjs verificar`

Se faltar algo, mostre o que é e peça autorização antes de instalar. Se nem o `node` existir, comece por ele.

### 2. Entender a marca
Olhe antes o que já existe (site, guia de marca, textos). Pergunte só o que faltar, tudo de uma vez:
1. Nome, o que faz em uma linha, site.
2. Qual é o aperto do cliente **antes** de conhecer a marca? Em que momento ele aparece?
3. Três coisas concretas que a marca faz hoje.
4. Uma frase que um cliente real mandaria no dia ruim.
5. Cor principal. Tem personagem ou símbolo em PNG com fundo transparente?
6. Música própria, da internet ou a batida do pacote?

### 3. Escrever o roteiro e esperar o OK
Leia [references/direcao.md](references/direcao.md). Entregue uma tabela com tempo, texto na tela, imagem e emoção. **Não renderize antes da aprovação.** Todo número e toda promessa precisa ser verdade; se não souber, pergunte.

### 4. Criar o projeto
`node <pasta desta skill>/motor/manifesto.mjs novo <pasta do projeto>`

Preencha `roteiro.js` do projeto. Ele controla textos, cores, música, gráfico, conversa e letreiro. Só mexa em `cena.js` se a ideia pedir um objeto ou movimento que o roteiro não alcança: leia antes [references/motor.md](references/motor.md).

### 5. Escolher a música
Leia [references/musica.md](references/musica.md). Quem escolhe é a pessoa, **ouvindo**. Você mede batida e volume, mas não ouve: nunca diga que uma música "ficou boa".

### 6. Conferir os quadros
Dentro do projeto: `node manifesto.mjs quadros`

Corrija todos os avisos `⚠`. Depois **abra `folha.jpg` e olhe quadro por quadro**: texto cortado, sobreposição, contraste, erro de português, conta que não fecha. Para ver uma troca de perto, passe os segundos: `node manifesto.mjs quadros 5.6,5.7,5.8`.

### 7. Prévia, aprovação, final
1. `node manifesto.mjs previa` gera `previa.mp4`, leve, com som. Mostre e espere o OK.
2. `node manifesto.mjs video` gera `video.mp4`. Rode em segundo plano, um por vez.
3. Confira duração, tamanho e volume com `ffprobe` e `ffmpeg -af ebur128` (perto de -14 LUFS) antes de entregar.

## Regras de qualidade
- Uma ideia por cena, de 2 a 5 palavras.
- Uma cor de marca, mais quase preto e quase branco. No aperto, luz apagada; na solução, luz acesa.
- O objeto de uma cena vira a cena seguinte. Evite corte seco sem motivo.
- Antes do maior impacto, silêncio. O impacto vem do contraste.
- Efeitos sonoros abaixo da música.
- Objetos do mesmo estilo visual. Não misture foto, clip-art e 3D.
- Não copie personagem, música, imagem ou frase de outra marca. Estrutura se estuda; obra não se copia.

## Limites, para avisar a pessoa
- O formato pronto é horizontal (1920x1080). Vertical exige reposicionar as cenas em `cena.js`; veja a seção em [references/motor.md](references/motor.md).
- Não há narração.

Deu erro? [references/problemas.md](references/problemas.md).
