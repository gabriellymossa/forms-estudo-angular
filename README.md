# FormsProject 🚀

**Descrição do projeto**

Projeto de estudo em Angular voltado para a criação e experimentação com formulários e componentes reutilizáveis. A aplicação funciona como um laboratório prático — inclui uma tela inicial finalizada, páginas como Home, Sobre e Serviços Prestados, exemplos de consumo de serviços HTTP e organização de estilos com SCSS; a tela de cadastro (formulários *template-driven*) ainda está em construção.

---

**Status do projeto** 🔧

- **Em desenvolvimento** — funcionalidades principais implementadas; testes unitários configurados.

---

**Lista de funcionalidades** ✅

- Páginas: `Home`, `Sobre`, `Serviços Prestados`, `Not Found`.
- Componentes reutilizáveis (ex.: `novo-componente`).
- Formulários com abordagem *template-driven* (`template-driven-forms`).
- Consumo de serviços/HTTP (ex.: `consume-service`).
- Rotas configuradas (arquivo `app.routes.ts`).
- Estilização com SCSS organizada por tema e layout.
- Testes unitários com Karma/Jasmine.

---

**Acesso ao projeto** 🔑

Para rodar o projeto localmente:

```bash
# clonar o repositório
git clone <REPO_URL>
cd forms-project-angular

# instalar dependências
npm install

# iniciar servidor de desenvolvimento
npm start
# ou
ng serve

# abrir no navegador
# http://localhost:4200/
```

Executar testes:

```bash
npm test
# ou
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
