# Fernanda Krokoscz

**Desenvolvedora Backend Júnior · C# e .NET**

Curso Engenharia de Software e colaboro no Ichor28, onde mantenho funcionalidades, investigo bugs e desenvolvo APIs REST. Trabalho com ASP.NET Core, Entity Framework Core, PostgreSQL e testes automatizados.

## Projetos

| Projeto | O que demonstra | Código |
| --- | --- | --- |
| API de lista de compras | API em ASP.NET Core para criar, consultar, editar, excluir e marcar itens como concluídos, com PostgreSQL. | [Controller e rotas](PortfolioFer/PortfolioFer/Features/Grocery/Controllers/GroceryController.cs) |
| Herbarium Artesanal | Landing page responsiva com catálogo de produtos artesanais e contato pelo WhatsApp. | [Repositório público](https://github.com/FerTheDev/herbarium-artesanal) |

## Caso do Ichor28 — descrição que não era salva

**Sintoma.** Ao editar um item da lista de compras, o nome era salvo, mas a descrição continuava com o valor anterior.

**Investigação.** Segui o caminho da descrição desde a requisição até a atualização do item. Encontrei duas lacunas: o contrato de atualização não recebia a descrição e o serviço só copiava o nome para o item antes de salvar.

**Correção.** Incluí a descrição no contrato e fiz o serviço aplicar o valor recebido antes de salvar.

**Validação.** Atualizei a descrição pela API e consultei o mesmo item em outra requisição. A consulta trouxe a nova descrição, o que confirmou que a mudança foi salva. Mais tarde, acrescentei um teste automatizado que verifica se o serviço devolve o nome e a descrição atualizados e se encaminha ambos ao repositório.

## Página do portfólio

O [HTML do portfólio](PortfolioFer/PortfolioFer/Frontend/index.html) contém a apresentação, os projetos e um resumo do caso. Abra o arquivo em um navegador para ver a página sem iniciar a API.
