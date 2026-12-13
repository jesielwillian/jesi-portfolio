<div align="center">
  <img src="imagens/logo.png" alt="Logo Jesi" width="112" />
  <h1>Jesi — Portfólio Front-end</h1>
  <p>Portfólio profissional com foco em design, performance e experiências digitais responsivas.</p>
  <p>
    <img src="https://img.shields.io/badge/HTML5-8B5CF6?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-8B5CF6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-8B5CF6?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Supabase-8B5CF6?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  </p>
</div>

---

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%238B5CF6" width="19" height="19" align="absmiddle" alt="sparkles" /> Sobre o projeto

Este repositório contém o portfólio de **Jesiel Vieira**, desenvolvedor Front-end. A aplicação é uma página única construída com HTML, CSS e JavaScript nativo, com identidade visual escura, detalhes em violeta, animações e layout responsivo.

O site apresenta perfil profissional, habilidades, projetos, serviços, experiência, perguntas frequentes e formulário de contato. Os projetos publicados são consultados no Supabase, e o pacote também inclui um painel administrativo para gerenciá-los.

## <img src="https://api.iconify.design/lucide/layout-dashboard.svg?color=%238B5CF6" width="19" height="19" align="absmiddle" alt="layout-dashboard" /> Recursos

- **Apresentação profissional:** seções Sobre, Habilidades, Projetos, Serviços, Experiência, FAQ e Contato.
- **Interface responsiva:** navegação adaptada para desktop, tablets e celulares.
- **Tema:** alternância entre tema escuro e claro, com preferência salva no navegador.
- **Projetos dinâmicos:** consulta os registros publicados em `portfolio_projects` no Supabase.
- **Busca e filtros:** pesquisa por projeto, filtros por categoria e paginação.
- **Detalhes dos projetos:** modal com informações e tecnologias.
- **Experiência interativa:** linha do tempo, contadores, FAQ e efeitos visuais.
- **Paleta de comandos:** acesso rápido por `Ctrl + K`.
- **Currículo:** botão para baixar `jesi-curriculo.pdf`.
- **Contato integrado:** grava as mensagens do formulário na tabela `portfolio_messages` do Supabase.
- **Painel administrativo:** login Supabase, gerenciamento de projetos, upload de imagens e consulta de mensagens.

## <img src="https://api.iconify.design/lucide/code-2.svg?color=%238B5CF6" width="19" height="19" align="absmiddle" alt="code" /> Tecnologias

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura semântica da aplicação |
| CSS3 | Layout, responsividade, temas e animações |
| JavaScript | Interações e lógica da interface, sem framework |
| Supabase | Banco de dados, autenticação, storage e mensagens |
| Font Awesome 6.5.2 | Ícones utilizados na interface |
| Google Fonts | Tipografia DM Sans e Space Grotesk |

## <img src="https://api.iconify.design/lucide/monitor-play.svg?color=%238B5CF6" width="19" height="19" align="absmiddle" alt="monitor-play" /> Como executar

**Opção 1 — Visual Studio Code**

1. Abra a pasta do projeto no Visual Studio Code.
2. Inicie o `index.html` com a extensão **Live Server**.

**Opção 2 — Servidor local com Python**

No terminal, dentro da pasta do projeto, execute:

```bash
python -m http.server 5500
```

Depois, acesse `http://localhost:5500` no navegador.

> A página pode ser aberta localmente, mas os recursos conectados ao Supabase dependem da configuração do projeto e de uma conexão com a internet.

## <img src="https://api.iconify.design/lucide/database.svg?color=%238B5CF6" width="19" height="19" align="absmiddle" alt="database" /> Configuração do Supabase

Para habilitar o painel administrativo, o cadastro dinâmico de projetos e o formulário de contato:

1. Crie ou abra o projeto no [Supabase](https://supabase.com/).
2. No **SQL Editor**, execute `supabase/admin-schema.sql`.
3. Em seguida, execute `supabase/portfolio-projects-migration.sql`. Esse script adiciona campos à tabela de projetos, configura o bucket público `portfolio-projects` e insere os cinco projetos iniciais.
4. Em **Authentication → Users**, crie o usuário que terá acesso ao painel.
5. Confira a URL do projeto e a chave pública (*anon/publishable*) em `admin/config.js`.
6. Publique a pasta `admin` junto com os demais arquivos. O painel fica disponível em `/admin/`.

O site consulta somente projetos com `status = 'published'`. No painel, marque um projeto como publicado para que ele apareça na página principal. As imagens enviadas pelo painel são armazenadas no bucket `portfolio-projects`.

O formulário de contato insere os dados em `portfolio_messages`; o painel permite consultar e excluir as mensagens conforme as permissões configuradas no banco.

### Segurança

- Use somente a chave pública (*anon/publishable*) no arquivo `admin/config.js`.
- **Nunca** coloque a chave `service_role` no front-end ou neste repositório.
- As políticas RLS incluídas permitem que usuários autenticados gerenciem projetos e mensagens. Portanto, crie apenas contas administrativas confiáveis e revise/restrinja as políticas antes de habilitar qualquer cadastro público.
- A chave pública não substitui as políticas de acesso do banco. Mantenha o RLS habilitado e revise as permissões das tabelas e do Storage.

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%238B5CF6" width="19" height="19" align="absmiddle" alt="folder-tree" /> Estrutura do projeto

```text
jesi-portfolio/
├── admin/
│   ├── admin.css
│   ├── admin.js
│   ├── config.js
│   ├── index.html
│   └── README.md
├── css/
│   ├── command.css
│   └── style.css
├── imagens/
│   ├── favicon.png
│   ├── logo.png
│   ├── mercado-jesi.webp
│   ├── nexus.webp
│   ├── passo.webp
│   ├── petlove.webp
│   ├── profile.webp
│   └── supercar.webp
├── js/
│   ├── command.js
│   ├── counter.js
│   ├── curriculo.js
│   ├── modal.js
│   ├── portfolio-projects.js
│   ├── script.js
│   ├── stars.js
│   └── timeline.js
├── supabase/
│   ├── admin-schema.sql
│   └── portfolio-projects-migration.sql
├── .gitignore
├── index.html
├── jesi-curriculo.pdf
└── readme.md
```

## <img src="https://api.iconify.design/lucide/globe.svg?color=%238B5CF6" width="19" height="19" align="absmiddle" alt="globe" /> Dependências externas

As fontes, os ícones e o cliente Supabase são carregados por CDN. É necessária conexão com a internet para esses recursos e para as integrações remotas funcionarem.

## <img src="https://api.iconify.design/lucide/user-round.svg?color=%238B5CF6" width="19" height="19" align="absmiddle" alt="user-round" /> Autor

**Jesiel Vieira** — Desenvolvedor Front-end.

- GitHub: [@jesielwillian](https://github.com/jesielwillian)
- Instagram: [@jesielvieira.dev](https://www.instagram.com/jesielvieira.dev/)

---

<div align="center">
  <sub>Desenvolvido com foco em design, performance e experiência.</sub>
</div>
