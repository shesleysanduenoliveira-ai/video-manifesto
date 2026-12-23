# Problemas comuns

| O que aparece | O que fazer |
|---|---|
| `não achei o Google Chrome` | Instale o Chrome, ou defina `CHROME_PATH` com o caminho do programa |
| `a cena não carregou. ERRO ...` | A mensagem diz o arquivo e a linha. Quase sempre é vírgula ou aspas em `roteiro.js` |
| `falta Python com numpy e scipy` | `python -m pip install numpy scipy` (no Mac e no Linux, `python3`) |
| `ffmpeg` não encontrado depois de instalar | Feche e abra o terminal |
| Aviso `⚠ ... encurte` | O texto não cabe. Corte palavras; não diminua a letra |
| `a música acaba antes do trecho` | Escolha outro compasso em `trechos` |
| Computador travando | `--abas 1` e feche outros programas |
| Render muito lento | O computador está sem placa de vídeo ativa. Aprove pela `previa` e faça o final uma vez só |
| Linux sem tela, ou como root | `CHROME_ARGS="--no-sandbox"`, só em máquina isolada |
| Corte fora da batida | `bpm` com duas casas e `fase` do `grade.py`. Erro pequeno se acumula até o fim |
| Janelas do Chrome sobrando após cancelar | Feche os processos do Chrome com `--headless` no nome do comando |
