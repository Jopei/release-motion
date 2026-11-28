# Como usar

Você conversa com o Claude Code dentro desta pasta. Ele lê o pedido, monta o projeto, renderiza, confere e entrega o vídeo.

## 1. Prepare os arquivos

| O quê | Como mandar |
|---|---|
| Roteiro, instruções, cores, chamada final | texto no chat |
| Link de exemplo (Instagram, YouTube...) | cole no chat |
| Áudio da voz (WAV ou MP3, versão final) | arquivo |
| Logo, fotos, trilha, modelo 3D, vídeo de exemplo | arquivo |

Os arquivos podem ficar em `entrada/`, em `exemplos/` (vídeos de referência) ou em qualquer pasta, desde que você informe o caminho. O Claude não ouve áudio enviado pelo chat: ele precisa do arquivo.

## 2. Faça o pedido

Só **voz** e **roteiro** são essenciais. O que faltar, o Claude escolhe e avisa.

```
VOZ: entrada/voz.mp3
ROTEIRO: ...
EXEMPLO: link, arquivo em exemplos/ ou "nenhum"
USAR DO EXEMPLO: estilo, ritmo, transições, tipografia ou tudo
ESTILO: A (produto/interface), B (editorial/colagem), 3D ou do exemplo
FORMATO: 9:16 ou 16:9
PRODUTO / TEMA:
PÚBLICO:
MARCA: logo, cores, fonte
IMAGENS: pasta ou "nenhuma"
TRILHA / EFEITOS: pasta ou "nenhum"
CHAMADA FINAL:
```

Pedidos curtos também funcionam: "faz um exemplo com a palavra comida", "faz um com objeto 3D".

## 3. O que acontece

1. A voz é transcrita com o tempo de cada palavra e comparada com o roteiro. Se não baterem, vale a voz, e a diferença é avisada.
2. O roteiro vira cenas, cada uma ligada a um bloco do [kit](../kit/KIT.md).
3. As animações são escritas em código, em `projetos/<nome>/`.
4. A checagem automática roda e os quadros são revisados.
5. O vídeo é renderizado, o volume é medido e o MP4 vai para a pasta de saída.

## 4. Receba o vídeo

A pasta de saída padrão é `D:\Downloads` (`/mnt/d/Downloads` no WSL). Se o nome já existir, o arquivo vira `_v2`, `_v3` e assim por diante. Para usar outra pasta:

```bash
DEST=/caminho/da/pasta tools/entregar.sh projetos/comida/comida.mp4
```

## 5. Peça ajustes

O Claude confere quadros parados e mede o volume, mas **não vê o vídeo rodando nem ouve o som**. Fluidez, ritmo e sincronia dependem do seu olhar. Diga o momento e o que mudar:

- "em 0:05 a transição está rápida demais"
- "troca o verde por azul"
- "o som do impacto está adiantado"
- "a frase final precisa ficar mais tempo"

## Usando vídeos de exemplo

```bash
tools/assistir.sh "https://www.instagram.com/p/..."   # link
tools/assistir.sh exemplos/video.mp4                  # arquivo
tools/assistir.sh exemplos/video.mp4 5                # 5 quadros por segundo
```

- O exemplo serve de referência de técnica, ritmo e estilo. Voz, texto, marca e cenas são seus.
- Se você tiver o prompt usado no exemplo, salve ao lado com o mesmo nome e final `.txt`.
- Alguns sites proíbem acesso automático, como o prompt-motion.com. Nesses casos, baixe pelo navegador e salve em `exemplos/`.
- Se o Instagram pedir login, exporte os cookies para `tools/cookies.txt`. Esse arquivo dá acesso à sua conta e nunca entra no repositório.

## Comandos úteis

| Comando | Para quê |
|---|---|
| `tools/instalar.sh` | instala tudo na pasta |
| `source tools/env.sh` | ativa as ferramentas no terminal |
| `tools/assistir.sh <link ou arquivo>` | prepara um vídeo para análise |
| `../../tools/checar.sh` (dentro do projeto) | resumo da checagem |
| `hyperframes render --no-browser-gpu -o video.mp4` | renderiza |
| `hyperframes transcribe voz.wav --engine parakeet --language pt` | tempo de cada palavra |
| `tools/entregar.sh <video.mp4> [nome]` | copia para a pasta de saída |
