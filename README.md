# Metrô sem dúvidas – Pagar, planejar e economizar

Site educativo do projeto de extensão de Engenharia da Computação com o MetrôRio. Reúne em um só lugar:

1. **Tutorial de pagamento:** pagar por aproximação e recarregar o cartão Giro pelo celular, em passos curtos.
2. **Guia de dias de evento:** o que costuma mudar e como se preparar em Carnaval, jogos no Maracanã e shows.
3. **Calculadora de gasto e economia:** compara o custo mensal do metrô com o do carro (combustível, estacionamento e pedágio) e estima o CO₂ evitado.

Também tem simulador de catraca e quiz. Alinhado aos ODS 11 (meta 11.2) e ODS 4 (meta 4.4).

## Como usar
Abra o `index.html` em qualquer navegador. Não precisa instalar nada nem ter servidor. A fonte vem do Google Fonts; sem internet, o navegador usa uma fonte do sistema.

## Estrutura
- `index.html`: estrutura da página e conjunto de ícones SVG
- `css/style.css`: visual (degradê azul, vidro, navegação em forma de linha de metrô)
- `js/app.js`: lições, guia de eventos, calculadora, simulador, quiz e acessibilidade
- `README.md`: este arquivo

## Acessibilidade
Botão “Acessibilidade” no topo, com interruptores: letra grande, alto contraste, mais espaço no texto, menos movimento e leitura em voz alta. Há ainda navegação por teclado, foco visível e botões grandes.

## Como editar o conteúdo
No `js/app.js`: `L` (lições), `E` (eventos), `Q` (quiz), `T` (simulador) e `CF` (campos e valores iniciais da calculadora). Edite o texto e salve.

## Observações
- Preferências e progresso ficam só no aparelho (localStorage). Nenhum dado pessoal é coletado.
- A calculadora é uma estimativa: usa 0,17 kg de CO₂ por km de carro e não inclui manutenção do carro nem integração com ônibus. Os valores iniciais são exemplos.
- Material educativo, não é canal oficial do MetrôRio. Confirme tarifa (R$ 7,90 por trecho em 2026), horários e regras no aplicativo, no site ou no SAC, 0800 595 1111.
