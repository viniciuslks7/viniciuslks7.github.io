# Revisão do portfólio

- [x] Deixar os projetos internos da Ciplafe em texto. A imagem da portaria e o link para ampliá-la saíram da página e do build.
- [x] Corrigir as ferramentas declaradas em português e inglês. Cursor é a IDE. Codex e Claude Code apoiam investigação, implementação e revisão.
- [x] Retirar o atalho da Recepção no exemplo de IA.
- [x] Consolidar o índice de repositórios em um link para o GitHub ao fim dos projetos. Cada estudo guarda seus links técnicos.
- [x] Revisar a entrega do dragão quadro a quadro e organizar a animação por parte do corpo.

## Movimento do dragão

| Bloco | Movimento |
| --- | --- |
| Trajetória | O corpo se aproxima, inclina, desacelera junto à pasta e sai da cena. O tempo da trajetória posiciona as outras trilhas. |
| Cabeça | O pescoço se orienta primeiro. A cabeça acompanha a inclinação do pescoço com amplitude menor. |
| Dorso | Uma onda percorre sete trechos do dorso. Os dois lados de cada junção têm o mesmo deslocamento. As escamas e o ventre se deformam entre as junções. |
| Patas | As quatro patas acompanham a posição e a rotação da articulação do dorso à qual se prendem. As dianteiras se estendem primeiro. As traseiras respondem com atraso. |
| Cauda e detalhes | A raiz da cauda acompanha o último trecho do dorso. Bigodes, juba, barba, barbatanas e mecha da cauda oscilam com atrasos próprios no tempo do voo. |
| Envelope e pasta | O envelope começa o arco na posição e velocidade da carga presa ao corpo. Chega à posição da badge com velocidade nula. Se o leitor voltar no percurso antes do contato, a pasta recupera o estado anterior à entrega. |

Na versão publicada em `190ab57`, o envelope ficava imóvel logo após a soltura enquanto o dragão seguia. A origem da soltura era obtida reposicionando temporariamente as animações no navegador. Agora ela vem da mesma geometria usada na animação, inclusive ao avançar direto para um ponto da entrega. O redimensionamento recompõe as trilhas no trecho corrente do voo.

Os testes do HTML offline percorrem as 15 pastas em desktop e celular. Verificam as junções do corpo e os apoios das patas durante o voo, além da soltura, da chegada e da volta manual no percurso.
