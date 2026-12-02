# Arquivos visuais do portfólio

## Retrato e identidade

A apresentação usa `profile.jpg`. O ícone da aba é `favicon.svg` e a imagem de compartilhamento é `social-cover.png`.

## Capas dos projetos

Os cinco cartões usam imagens WebP de 1200 × 660 px nesta pasta.

| Projeto | Arquivo |
| --- | --- |
| Keel | `cover-keel.webp` |
| Star Wars API | `cover-starwars.webp` |
| Auxilium | `cover-auxilium.webp` |
| Analytics Dashboard | `cover-analytics.webp` |
| Santuário Retsu | `santuario-retsu.webp` |

Ao trocar uma capa, atualize a descrição em português em `index.html` e em inglês em `js/main.js`. Se mudar o nome do arquivo, ajuste também a lista de arquivos distribuídos. [Script de build](../scripts/build.mjs)

A experiência profissional na Ciplafe usa `recepcao-ciplafe.webp`, uma captura de 1920 × 920 px da tela da portaria com dados fictícios. A mesma imagem aparece na ficha e pode ser ampliada.

## Currículos para download

O botão de currículo acompanha o idioma do site. Para atualizar a versão publicada, substitua o PDF em português e o PDF em inglês nos respectivos caminhos.

- Português do Brasil — `cv/vinicius-oliveira-pt-br.pdf`
- Inglês — `cv/vinicius-oliveira-en.pdf`

Gere o site com `npm run build` e a prévia de arquivo único com `npm run preview:standalone`. Os dois testes de download conferem o PDF selecionado em cada idioma.
