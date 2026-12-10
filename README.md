# Calculadora

Projeto de calculadora com duas versões: uma em **Java**, que roda no terminal, e outra em **HTML, CSS e JavaScript**, que roda no navegador, com visual pastel.

## Versão Java (terminal)

Calculadora com menu para somar, subtrair, multiplicar e dividir.

### Funcionalidades
- Quatro operações básicas
- Menu em loop até o usuário escolher sair
- Validação de entradas inválidas (letras no lugar de números)
- Tratamento de divisão por zero

### Como executar
Requer o JDK 17 ou superior.

    cd java
    javac Calculadora.java
    java Calculadora

## Versão web (navegador)

Calculadora com interface colorida, estilo pastel.

### Funcionalidades
- Soma, subtração, multiplicação e divisão
- Números decimais
- Botões **C** (limpar), **⌫** (apagar) e **±** (inverter sinal)
- Histórico da conta no topo do visor, por exemplo `7 + 3 =`
- Operações em sequência
- Tratamento de divisão por zero
- Suporte ao teclado: números, `+ - * /`, Enter, Backspace e Esc

### Como executar
Abra o arquivo `web/index.html` no navegador (duplo clique). Não precisa instalar nada.

## Tecnologias
- Java 17
- HTML5, CSS3 e JavaScript

## Observações
As duas versões são independentes: a página web faz as contas em JavaScript e não depende do programa Java.

As operações são calculadas passo a passo, na ordem em que são digitadas, como em uma calculadora comum.
