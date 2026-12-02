# AeroFood — Sua fome ganhou asas

## Sobre o projeto

A AeroFood é uma plataforma acadêmica de delivery inteligente por drones autônomos, ambientada na região do Recife Antigo, em Pernambuco.

O projeto tem como objetivo demonstrar a aplicação de agentes inteligentes na automação de processos logísticos, conectando consumidores, restaurantes e uma frota de drones em um ambiente de simulação.

## Arquitetura do projeto

O sistema é dividido em três módulos:

- **Plataforma comercial:** interface de pedidos e acompanhamento das entregas.
- **Agente inteligente:** gerenciamento de pedidos, seleção de drones, análise de capacidade, bateria e rotas.
- **Simulação 3D:** representação virtual da cidade e execução das missões de entrega.

## Plataforma comercial

Escopo previsto:

- Cadastro e login de usuários.
- Catálogo de restaurantes.
- Cardápios digitais.
- Pesquisa de produtos.
- Carrinho de compras.
- Cálculo do peso total do pedido.
- Seleção de pontos de retirada.
- Checkout e pagamento simulado.
- Acompanhamento de pedidos.
- Histórico de compras.
- Gestão de restaurantes.

## Identidade visual

A identidade visual comercial foi desenvolvida com base nas cores da central operacional, adaptando sua linguagem para uma experiência mais intuitiva, acessível e convidativa ao consumidor.

- Roxo: #9364F5
- Ciano: #25BCE8
- Azul-escuro: #141827
- Branco: #F5F7FA

## Tecnologias

- TypeScript
- CSS
- JavaScript
- Vite
- Lovable
- GitHub

## Integração com o agente inteligente

A plataforma comercial deverá encaminhar os pedidos ao agente inteligente, que será responsável pelas decisões operacionais.

Informações previstas para integração:

- Identificador do pedido.
- Identificador do cliente.
- Identificador do restaurante.
- Produtos e quantidades.
- Peso total.
- Ponto de coleta.
- Ponto de retirada.
- Valor do pedido.
- Status.
- Data e horário.

A estrutura definitiva dos dados, os endpoints e os mecanismos de comunicação deverão ser alinhados entre os responsáveis pelos três módulos.

## Fluxo operacional

1. O cliente seleciona um restaurante.
2. Adiciona produtos ao carrinho.
3. Seleciona um ponto de retirada autorizado.
4. Confirma o pedido.
5. O pedido é encaminhado ao agente inteligente.
6. O agente seleciona um drone adequado.
7. O drone coleta o pedido no restaurante.
8. A entrega é executada na simulação 3D.
9. O cliente acompanha e confirma o recebimento.

## Simulação 3D

https://aerofood.vercel.app/

## Execução local

Pré-requisitos: Node.js, npm e acesso ao repositório.

```bash
git clone https://github.com/henriqueechb/screenshot-perfect.git
cd screenshot-perfect
npm install
npm run dev
```

## Status do desenvolvimento

- [x] Definição da identidade visual comercial.
- [x] Desenvolvimento da interface inicial.
- [x] Sincronização com GitHub.
- [ ] Validação das funcionalidades.
- [ ] Autenticação e persistência de dados.
- [ ] Integração com o agente inteligente.
- [ ] Integração com a simulação 3D.
- [ ] Testes completos do sistema.

## Observações

Este é um projeto acadêmico demonstrativo. Não realiza pagamentos reais nem opera drones físicos.

Os dados demonstrativos dos restaurantes e pontos de retirada deverão ser compatibilizados com a cidade virtual.

Projeto desenvolvido no curso de Sistemas para Internet — Universidade Católica de Pernambuco (UNICAP).
