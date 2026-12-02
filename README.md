# Dev Study Tracker

Plataforma interativa de acompanhamento de estudos em desenvolvimento de software. A aplicação web organiza um grupo de estudos e permite acompanhar a conclusão dos temas ao longo de 16 semanas.

## Objetivo e contexto

O projeto surgiu de uma necessidade real: organizar um grupo de estudos com uma sequência clara de assuntos, materiais acessíveis e uma forma simples de visualizar o avanço. O cronograma reúne 64 temas, distribuídos em quatro meses, com uma hora de estudo de segunda a quinta e avaliações orais nos fins de semana.

## Funcionalidades

- Marcação de temas concluídos e destaque das respectivas linhas.
- Contador e barra de progresso geral com percentual.
- Persistência local no navegador, com aviso quando o armazenamento não está disponível.
- Filtro por mês, sem alterar o progresso geral.
- Reinício do progresso mediante confirmação.
- Impressão ou exportação para PDF pelo navegador, respeitando o filtro selecionado.
- Links para buscas de aulas em português no YouTube; os vídeos não são previamente selecionados.
- Tabelas com rolagem horizontal em telas pequenas e navegação por teclado.
- Metodologia diária, critérios para avaliação oral e proposta de projeto coletivo.

## Cronograma

| Período | Conteúdo |
| --- | --- |
| Mês 1 | Lógica, fundamentos de Python e orientação a objetos |
| Mês 2 | Estruturas de dados, Git, GitHub, bancos de dados e SQL |
| Mês 3 | Desenvolvimento web, JavaScript, HTTP, APIs e FastAPI |
| Mês 4 | Qualidade, testes, debugging, logs, observabilidade, Docker e CI/CD |

Os temas do cronograma são assuntos de estudo; não representam dependências desta aplicação.

## Tecnologias

HTML5, CSS3 e JavaScript, com DOM, eventos e LocalStorage. Não há frameworks, instalação de pacotes, backend ou etapa de build.

## Como executar localmente

1. Clone o repositório e entre na pasta:

   ```sh
   git clone https://github.com/daltondrv-dev/dev-study-tracker.git
   cd dev-study-tracker
   ```

2. Abra `index.html` em um navegador moderno para consultar o cronograma.
3. Para testar a persistência em uma origem HTTP estável, utilize um servidor estático local, como a extensão Live Server do VS Code. Abra `index.html` com **Open with Live Server** e mantenha o mesmo endereço e porta entre sessões.

O comportamento do LocalStorage em arquivos abertos por `file://` depende do navegador. O progresso fica no navegador e na origem em que foi salvo: não é compartilhado entre participantes, dispositivos ou entre a versão local e o GitHub Pages. Limpar os dados do site também remove o progresso. A chave `grupo-estudos-v1` e os IDs originais foram preservados para manter compatibilidade na mesma origem.

## Estrutura

```text
dev-study-tracker/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
└── README.md
```

## Publicação no GitHub Pages

URL prevista após habilitar a publicação: **https://daltondrv-dev.github.io/dev-study-tracker/**.

No repositório, acesse **Settings → Pages → Deploy from a branch → main → /(root) → Save**. Aguarde a implantação e consulte o endereço informado pelo GitHub. Os arquivos CSS e JavaScript usam caminhos relativos compatíveis com o subdiretório do projeto.

Referência: [configurar a origem de publicação no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Status

Versão inicial funcional, organizada para publicação estática. O acompanhamento é individual e local; não existe autenticação ou sincronização de progresso do grupo.

## Roadmap

- [x] Cronograma de 16 semanas e acompanhamento por tema.
- [x] Filtro mensal, persistência local e impressão.
- [x] Separação de HTML, CSS e JavaScript e documentação.
- [ ] Exportação e importação do progresso.
- [ ] Seleção e revisão de materiais de estudo por tema.
- [ ] Indicadores de progresso por mês.
- [ ] Ampliar a validação de acessibilidade com participantes do grupo.

## Aprendizado

O desenvolvimento permite praticar HTML semântico, layouts responsivos, manipulação do DOM, eventos, armazenamento local, tratamento de falhas e versionamento com Git. A evolução do projeto parte do uso real pelo grupo e de melhorias incrementais.

Ferramentas de inteligência artificial foram utilizadas como apoio durante o desenvolvimento, auxiliando na organização, revisão e exploração de soluções. As decisões sobre objetivos, conteúdo e evolução permanecem vinculadas às necessidades do projeto e à revisão de quem o desenvolve.
