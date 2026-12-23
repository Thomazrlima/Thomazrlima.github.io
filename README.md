<div align="center">
  <a href="https://thomazrlima.github.io/">
    <img src="docs/portfolio-desktop.webp" alt="Portfólio pessoal de Thomaz Lima" width="100%">
  </a>
  <br>
  <h1>Thomaz Lima | Portfólio</h1>
  <p><strong>Engenharia de Dados · Desenvolvimento de Software</strong></p>
  <p><a href="https://thomazrlima.github.io/">Acessar o site</a> · <a href="https://www.linkedin.com/in/thomazrlima/">LinkedIn</a> · <a href="https://github.com/Thomazrlima">GitHub</a></p>
</div>

## Sobre

Portfólio pessoal com meus projetos, trajetória acadêmica e especialidades. Atuo em Engenharia de Dados na Visagio, curso Ciência da Computação na CESAR School e concluí uma mobilidade acadêmica na Universidade do Algarve em 2025.

O site mantém sua identidade original: preto, azul `#0494ea`, tipografia Poppins e marca própria. A interface foi organizada para tornar os projetos fáceis de encontrar em computadores e celulares.

## Projetos selecionados

<img src="docs/portfolio-projetos.webp" alt="Galeria de projetos do portfólio, com APEX Reader, Kreature, Saltim Café, ForgeFit e Dexu" width="100%">

| Projeto | O que desenvolve | Acesso |
| :--- | :--- | :--- |
| **APEX Reader** | Leitura digital, navegação por capítulos e suporte a seis idiomas. | [Leitor](https://apex-reader-demo-thomaz.admirablepeacock64.chatgpt.site) · [Código](https://github.com/Thomazrlima/apex-reader) |
| **Kreature** | Gestão financeira pessoal e importação de dados. | [Código](https://github.com/Taverna-Hub/Kreature) |
| **Saltim Café** | Gestão operacional de cafeteria e análise dos dados de estoque e vendas. | [Código](https://github.com/Voltz-Corp/Projetos-6-Saltim) |
| **ForgeFit** | Gestão de academias, reservas, presença e cancelamento. | [Demonstração](https://forgefit.vercel.app/) · [Código](https://github.com/Thomazrlima/ForgeFit) |
| **Dexu** | Planejamento de times em 38 jogos principais de Pokémon, com regras por campanha, cobertura por tipo e Pokédex de 1.025 espécies. | [Código](https://github.com/Thomazrlima/Dexu) |

A galeria mostra as marcas oficiais inicialmente; passe o mouse sobre a imagem ou toque em **Ver tela** no celular para ver a captura real da aplicação. O botão também funciona por teclado. Os links de cada projeto permanecem separados.

<img src="docs/portfolio-projetos-hover.webp" alt="Capturas reais exibidas ao alternar cada projeto" width="100%">

### Origem das capturas

- **APEX Reader:** estante em execução a partir da distribuição publicada; [leitor público](https://apex-reader-demo-thomaz.admirablepeacock64.chatgpt.site).
- **Kreature:** frontend executado com o [fixture e2e oficial](https://github.com/Taverna-Hub/Kreature/tree/main/e2e) adaptado localmente a transações sintéticas de demonstração em quatro meses, sem acesso à conta ou ao Supabase.
- **Saltim Café:** dashboard local, backend FastAPI e PostgreSQL com os [CSV sintéticos do próprio repositório](https://github.com/Voltz-Corp/Projetos-6-Saltim/tree/main/data).
- **ForgeFit:** frontend real executado em ambiente de demonstração isolado, com os dados de [mockData do próprio repositório](https://github.com/Thomazrlima/ForgeFit/blob/main/projeto/frontend/src/main/react/src/pages/Aulas/mockData.ts). Não é captura de produção ou dados reais de alunos.
- **Dexu:** captura de teste funcional do Team Builder integrando a versão do projeto; [repositório](https://github.com/Thomazrlima/Dexu). Não representa hospedagem pública.

As capturas foram comprimidas em WebP para o portfólio; não são mockups. Os dados de demonstração não representam contas ou transações de pessoas reais.

## Pipeline Challenge

Uma interação opcional para conectar, em ordem, as etapas simplificadas de um pipeline. O desafio roda diretamente no navegador, não coleta dados pessoais nem exige login.

<img src="docs/pipeline-challenge.webp" alt="Pipeline Challenge com cinco etapas conectadas" width="100%">

## Tecnologias

- **HTML5**: conteúdo e estrutura semântica.
- **CSS3**: layout responsivo, identidade e componentes visuais.
- **JavaScript**: navegação e interação com o pipeline.
- **GitHub Pages**: hospedagem estática.

## Executar localmente

Não há instalação de dependências nem etapa de compilação.

```bash
git clone https://github.com/Thomazrlima/Thomazrlima.github.io.git
cd Thomazrlima.github.io
python -m http.server 8000
```

Abra [http://localhost:8000](http://localhost:8000).

```text
.
├── index.html      # Conteúdo e navegação
├── style.css       # Identidade visual e responsividade
├── menu.js         # Menu móvel e interação
├── images/         # Marca e mídias dos projetos
└── docs/           # Capturas do site
```

## Visualização em celular

<img src="docs/portfolio-mobile.webp" alt="Página inicial do portfólio em dispositivo móvel" width="360">

## Licença

Consulte o arquivo [LICENSE](LICENSE). Os ícones locais são do [Bootstrap Icons v1.10.5](https://github.com/twbs/icons/tree/v1.10.5), sob [licença MIT](docs/BOOTSTRAP-ICONS-LICENSE.md).
