# Do que é composto

O estúdio é a soma de um agente (o Claude), um conjunto de ferramentas locais e um kit com as regras de estilo.

## Visão geral

```
voz + roteiro + referências
        │
        ▼
   Claude Code ──── kit/KIT.md (estilos, blocos, regras)
        │      └─── skills do HyperFrames (regras de composição)
        ├─ assistir.sh ── yt-dlp, FFmpeg, Parakeet ── entende a referência
        ├─ transcribe ─── Parakeet ───────────────── tempo de cada palavra
        ├─ HTML, SVG, GSAP, Three.js ─────────────── escreve a animação
        ├─ HyperFrames + Chrome + FFmpeg ─────────── confere e renderiza
        └─ entregar.sh ───────────────────────────── pasta de saída
```

## As peças

| Peça | Papel |
|---|---|
| **Claude** (via Claude Code) | dirige: interpreta o pedido, escreve roteiro visual e código, revisa quadros e corrige |
| **HyperFrames 0.9.104** | transforma HTML em vídeo, quadro a quadro, sempre com o mesmo resultado |
| **Skills do HyperFrames** | `hyperframes`, `hyperframes-cli`, `hyperframes-registry` e `media-use`: regras de composição, movimento, som e mídia |
| **GSAP 3.15** | linha do tempo das animações |
| **Three.js 0.187** | cenas e objetos 3D |
| **Chrome headless** | desenha cada quadro |
| **FFmpeg** | monta vídeo e áudio, extrai quadros, mede volume |
| **Parakeet TDT 0.6B v3** | transcrição local, com o tempo de cada palavra |
| **yt-dlp** | baixa vídeos de referência |
| **Node.js 24** | executa o HyperFrames |

Tudo roda na sua máquina, e a telemetria do HyperFrames fica desligada. O que sai dela: a conversa com o Claude, os downloads das ferramentas e das referências, o GSAP (CDN) e fontes buscadas pelo HyperFrames.

## Pastas

| Pasta | Conteúdo | No repositório |
|---|---|---|
| `kit/` | estilos, blocos, regras e fontes | sim |
| `docs/` | esta documentação | sim |
| `projetos/` | um projeto por vídeo | só os exemplos `comida` e `burger3d` |
| `tools/` | scripts | sim (binários não) |
| `entrada/` | voz, logo, imagens | só a pasta vazia |
| `exemplos/` | vídeos de referência enviados por você | só a pasta vazia |
| `videos/` | análises geradas pelo `assistir.sh` | não |
| `.claude/skills/` | skills instaladas | não |

## Como um projeto é montado

- `index.html`: duração, cenas e efeitos sonoros.
- `compositions/*.html`: uma cena por arquivo (projetos 2D com várias cenas).
- `lib/*.js`: cena 3D, desenhada a partir do tempo do vídeo.
- `assets/`: fontes, imagens e sons.

Nada depende de relógio ou sorteio: cada quadro é calculado a partir do tempo, então o render sempre sai igual.

## O que o Claude faz e o que não faz

| Faz | Não faz |
|---|---|
| tipografia animada, telas de app, cards, mapas, ícones | fotos ou 3D fotorrealista |
| ilustração vetorial e 3D estilizado em código | compor trilha musical |
| sincronizar com a voz pelo tempo das palavras | ouvir o áudio |
| revisar quadros parados e medir volume | ver o vídeo em movimento |
| analisar referências por imagem e transcrição | copiar cena por cena o trabalho de outra pessoa |

## Desempenho medido

Em um i5-12450H com 6 GB de memória no WSL, renderizando pela CPU:

| Projeto | Duração | Render |
|---|---|---|
| `comida` (2D) | 14,2 s | 25 s |
| `burger3d` (3D) | 11 s | 2 min |
| Transcrição de 35 s de áudio | | 9 s |
