# release-motion

Estúdio de motion design operado pelo **Claude Code**: você manda a voz e o roteiro, o Claude cria as animações em código e entrega o MP4. Sem After Effects e sem editor de vídeo.

**Versão 1.1.0** · 29/11/2026 ([o que mudou](#novidades-na-110))

| `projetos/comida` (2D, 14 s) | `projetos/burger3d` (3D, 11 s) |
|---|---|
| ![Quadros do vídeo comida](docs/img/comida.jpg) | ![Quadros do vídeo burger3d](docs/img/burger3d.jpg) |
| [assistir](projetos/comida/comida.mp4) | [assistir](projetos/burger3d/burger3d.mp4) |

## Documentação

- [Como usar](docs/COMO-USAR.md): o que mandar, como pedir e como revisar.
- [Do que é composto](docs/COMPOSICAO.md): peças, fluxo interno e limites.
- [Kit de motion](kit/KIT.md): estilos, blocos de animação e modelo de pedido.

## Novidades na 1.1.0
- Kit v3: 4 novas referências analisadas por imagem e transcrição, 3 estilos novos (C, D e E) e 34 blocos novos.
- A pasta `projetos/` passa a ficar fora do repositório, exceto os exemplos `comida` e `burger3d`. Vídeos de clientes continuam só na máquina.

## O que tem nesta versão

**Produção de vídeo**
- Animação em HTML, SVG e GSAP renderizada em MP4 com HyperFrames (1080x1920 ou 1920x1080, 30 fps).
- Objetos 3D modelados em código com Three.js, com luz, sombra e rótulos presos ao objeto.
- Efeitos sonoros sincronizados com a imagem e volume medido (alvo de -14 LUFS).
- Transcrição em português com o tempo de cada palavra, para sincronizar animação e voz.

**Análise de referências**
- `tools/assistir.sh` recebe um link ou arquivo e gera quadros, folhas de contato, áudio e transcrição.

**Kit de motion**
- Cinco estilos catalogados a partir de 8 vídeos de referência (produto/interface, editorial/colagem, cinema escuro com luz, fintech com mascotes e escuro neon), com 65 blocos de animação descritos, regras de movimento e modelo de pedido.

**Exemplos prontos**
- `comida`: vetor 2D, 5 cenas, transições em que um objeto vira o fundo da cena seguinte.
- `burger3d`: hambúrguer 3D que empilha, abre em vista explodida e fecha.

**Ferramentas**
- Instalação inteira dentro da pasta do projeto, com checksum de Node, yt-dlp e FFmpeg.
- Entrega automática na pasta de saída, sem sobrescrever arquivos.

### Ainda não tem
- Exemplo público com locução: vídeos com voz já foram feitos, mas são de clientes e ficam fora do repositório.
- Gerador de trilha reutilizável no repositório: hoje cada projeto sintetiza a própria trilha.
- Blocos do kit como componentes reutilizáveis: estão descritos, e só parte deles foi programada nos exemplos.
- Estilo editorial/colagem produzido na prática.
- Render com placa de vídeo: hoje roda na CPU.

## Instalação

Requisitos: Linux x64 ou WSL (testado no Ubuntu 26.04), [Claude Code](https://claude.com/claude-code), cerca de 2,5 GB livres.

```bash
sudo apt update && sudo apt install -y curl git python3 xz-utils libnss3 libnspr4 libasound2t64
git clone https://github.com/Jopei/release-motion.git
cd release-motion
tools/instalar.sh
```

Para conferir, renderize um exemplo:

```bash
source tools/env.sh
cd projetos/comida
hyperframes render --no-browser-gpu -o teste.mp4
```

Depois abra a pasta no Claude Code e siga o [Como usar](docs/COMO-USAR.md).

## O que fica fora do repositório

Vídeos de referência baixados, transcrições deles, arquivos de entrada, cookies, binários e efeitos sonoros soltos. O `tools/instalar.sh` recria o que é ferramenta.

## Créditos e licenças de terceiros

| Componente | Licença |
|---|---|
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Apache-2.0 |
| [Three.js](https://threejs.org) (cópia em `projetos/burger3d/lib/three`) | MIT |
| [GSAP](https://gsap.com) (carregado por CDN) | licença padrão do GSAP |
| [yt-dlp](https://github.com/yt-dlp/yt-dlp) | Unlicense |
| [FFmpeg](https://ffmpeg.org) (build GPL) | GPL |
| Parakeet TDT 0.6B v3, da NVIDIA | CC-BY-4.0 |
| Plus Jakarta Sans (`kit/fontes`) | OFL |
| Efeitos sonoros dos exemplos | Pixabay Content License ([créditos](projetos/comida/assets/sfx/CREDITS.md)) |
