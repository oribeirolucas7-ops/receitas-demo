# Receitas Fáceis

Aplicação web de receitas culinárias com navegação por filtros, desenvolvida com HTML, CSS e JavaScript puro.

## Sobre o projeto

O Receitas Fáceis permite explorar receitas por categoria, tempo de preparo ou nível de dificuldade. Ao selecionar uma receita, a página exibe ingredientes e modo de preparo completos, tudo em uma única página com navegação dinâmica.

## Funcionalidades

- Navegação por três filtros: Categoria, Tempo e Dificuldade
- Visualização completa da receita com descrição, ingredientes e modo de preparo
- Botão de retorno à tela inicial em todas as seções
- Logo clicável que também retorna ao início

## Receitas disponíveis

| Receita | Categoria | Tempo | Dificuldade |
|---|---|---|---|
| Omelete Fit | Fitness | Até 10 min | Fácil |
| Arroz à Grega | Pratos Rápidos | Até 20 min | Médio |
| Bolo de Cenoura | Sobremesas | Até 40 min | Médio |
| Lasanha Caseira | Massas | Mais de 1h | Difícil |

## Estrutura do projeto
receitas-demo/
├── index.html
├── script.js
└── styles.css

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript Vanilla

## Como executar

Não requer instalação. Basta clonar o repositório e abrir o index.html no navegador.

Como funciona a navegação
O projeto usa uma lógica de abas ocultas: todas as seções existem no HTML, mas apenas uma fica visível por vez. O JavaScript controla qual seção exibir e injeta dinamicamente os dados da receita no DOM ao clicar em um item da lista.

Desenvolvido por Lucas Ribeiro 

