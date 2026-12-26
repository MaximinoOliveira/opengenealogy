# OpenGenealogy — Guia rápido em português

## Experimentar

1. Abre o ficheiro dist/OpenGenealogy.html no navegador. Não tens de instalar nada.
2. A família inicial é uma demonstração inteiramente fictícia. Para a tua árvore, seleciona **New tree**.
3. Introduz o nome da árvore e carrega em **Create tree**.
4. Seleciona **Add first person** ou o botão **+** da lista de pessoas.
5. Introduz os dados da pessoa e carrega em **Save person**.
6. Cria outra pessoa e utiliza **Relationships → Manage** para estabelecer relações.
7. Escolhe **Parent** (pai/mãe/progenitor), **Child** (filho/a) ou **Partner** (parceiro/a); escolhe outra pessoa e grava a relação.
8. Para alterar a pessoa de referência na árvore, usa **Set as root**.

## Visualizações

- **Tree:** árvore tradicional.
- **Circle:** mapa radial por gerações.
- **Unique:** cada antepassado é mostrado uma única vez; as ligações partilhadas aparecem a tracejado.
- **Ancestors:** ascendência.
- **Descendants:** descendência.
- **Generations:** número de gerações apresentadas; **All** para todas as disponíveis, sujeito ao limite de segurança de 2.500 ocorrências desenhadas.
- Arrasta o fundo para deslocar, usa a roda do rato para aproximar/afastar, ou usa os botões +/− e **Fit**.

## Fontes e privacidade

- **Documented:** evidência documental.
- **Family account:** testemunho ou informação familiar.
- **Hypothesis:** hipótese ainda não confirmada.
- **Unknown:** evidência desconhecida.
- Nas fichas podes adicionar datas, batismo, profissão, residência, fontes (título, URL, referência e notas) e outros acontecimentos.
- Os dados ficam no armazenamento local do navegador, não num servidor. A versão original da tua árvore familiar não faz parte deste repositório.
- Guarda backups através de **Export → OpenGenealogy JSON**. É o formato que conserva toda a informação da aplicação.
- O importador GEDCOM suporta campos comuns e ainda não é totalmente compatível com todos os programas de genealogia.
- O formato **Privacy-filtered JSON** reduz informações de pessoas vivas ou sem data de óbito. Não constitui garantia de anonimato: revê sempre o ficheiro antes de o partilhares.
- A interface desta versão está em inglês para permitir divulgação internacional.

## Publicar no GitHub

O código está preparado para publicação, mas a criação do repositório é uma ação distinta.

1. Em GitHub, cria um repositório público novo, por exemplo **opengenealogy**. Verifica primeiro se o nome é adequado e está disponível.
2. Extrai o ZIP. Carrega os **conteúdos** da pasta OpenGenealogy (incluindo os ficheiros/pastas iniciados por ponto), não o HTML da tua família, nem os teus backups pessoais.
3. Confirma que o repositório contém README, LICENSE, src, tests, dist e .github.
4. Faz um primeiro commit real, por exemplo **Initial release: local-first genealogy workspace**.
5. Nas definições do repositório, seleciona **Pages**, em **Build and deployment**, e configura a publicação a partir do ramo principal, na pasta raiz. Se a interface do GitHub tiver mudado, segue as instruções oficiais atuais.
6. Depois de o site estar instalado, testa-o com dados fictícios e publica uma release v0.1.0, identificada como versão inicial.
7. Partilha o projeto com investigadores genealógicos, recolhe feedback real e convida pessoas a reportarem bugs ou contribuírem.

Não inventes utilizadores, métricas de downloads, estrelas, contribuições ou histórico. Um repositório público novo pode demonstrar atividade legítima recente, mas não garante por si só aceitação no programa Claude for Open Source.
