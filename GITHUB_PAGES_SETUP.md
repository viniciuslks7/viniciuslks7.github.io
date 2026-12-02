# Publicar o portfólio no GitHub Pages

O repositório `viniciuslks7/viniciuslks7.github.io` publica os arquivos gerados em `dist/` pelo workflow **Deploy portfolio to GitHub Pages**. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions** como origem. [Configuração do workflow](.github/workflows/pages.yml)

## Conferir a prévia local

Na raiz do repositório, use Node.js 22 para reproduzir o ambiente do workflow.

```sh
npm ci
npm run check
npm run build
npm run preview
```

Abra [a prévia local](http://localhost:4173). Após editar os arquivos-fonte, rode `npm run build` novamente para atualizar a prévia.

## Publicar e conferir a versão

1. Uma pull request para `main` executa a validação do commit da revisão. O workflow verifica o build, os testes de navegador, a prévia offline e o resultado do GitGuardian para esse commit.
2. Quando a alteração entra em `main`, o GitHub Actions inicia uma execução para o novo commit. Para republicar a versão atual, abra **Actions → Deploy portfolio to GitHub Pages → Run workflow** e selecione `main`.
3. Na execução, confira se os jobs **build**, **GitGuardian app approval** e **deploy** concluíram com sucesso. O job **deploy** confere se o artefato e o resultado do GitGuardian correspondem ao commit atual de `main`. Ao concluir, o ambiente **github-pages** mostra o endereço publicado. [Abrir o portfólio](https://viniciuslks7.github.io/)

Se uma publicação ficar bloqueada, consulte o primeiro job com erro na execução de `main`. Para falhas de verificação do GitGuardian, confira o resultado **GitGuardian Security Checks** no mesmo commit. [Detalhes do controle de publicação](docs/SECURITY-GATE.md)
