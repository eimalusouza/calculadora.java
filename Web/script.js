const visorResultado = document.getElementById("resultado");
const visorHistorico = document.getElementById("historico");

const SIMBOLOS = { "+": "+", "-": "−", "*": "×", "/": "÷" };
const MAX_DIGITOS = 12;

let atual = "0";          // número que está sendo digitado
let anterior = null;      // primeiro operando
let operador = null;      // operação pendente
let recomecar = false;    // true depois de "=" ou erro
let ultimaConta = "";     // conta mostrada em cima depois do "="
let erro = false;

function calcular(a, op, b) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? null : a / b;
    default:  return b;
  }
}

function formatar(texto) {
  return String(texto).replace(".", ",");
}

function paraTexto(numero) {
  // evita erros de ponto flutuante (0,1 + 0,2) e números gigantes
  let texto = String(parseFloat(numero.toPrecision(12)));
  if (texto.length > 14) texto = numero.toExponential(6);
  return texto;
}

function atualizarTela() {
  visorResultado.textContent = erro ? "Erro: divisão por zero" : formatar(atual);
  visorResultado.style.fontSize = visorResultado.textContent.length > 11 ? "1.8rem" : "";
  if (anterior !== null && operador) {
    visorHistorico.textContent = `${formatar(anterior)} ${SIMBOLOS[operador]}`;
  } else {
    visorHistorico.textContent = ultimaConta;
  }
  document.querySelectorAll(".tecla.operador").forEach((botao) => {
    botao.classList.toggle("ativo", botao.dataset.op === operador && atual === "0");
  });
}

function limpar() {
  atual = "0"; anterior = null; operador = null; recomecar = false; erro = false;
  ultimaConta = "";
  atualizarTela();
}

function digitar(digito) {
  if (erro || recomecar) { limpar(); }
  if (atual === "0") atual = digito;
  else if (atual.replace(/[-.]/g, "").length < MAX_DIGITOS) atual += digito;
  atualizarTela();
}

function virgula() {
  if (erro || recomecar) { limpar(); }
  if (!atual.includes(".")) atual += ".";
  atualizarTela();
}

function apagar() {
  if (erro || recomecar) { limpar(); return; }
  atual = atual.length > 1 && !(atual.length === 2 && atual.startsWith("-"))
    ? atual.slice(0, -1)
    : "0";
  atualizarTela();
}

function inverterSinal() {
  if (erro || atual === "0") return;
  atual = atual.startsWith("-") ? atual.slice(1) : "-" + atual;
  atualizarTela();
}

function escolherOperador(op) {
  if (erro) return;
  if (operador && !recomecar && anterior !== null) {
    igual(true);
    if (erro) return;
  }
  anterior = parseFloat(atual);
  operador = op;
  atual = "0";
  recomecar = false;
  atualizarTela();
}

function igual(encadeado = false) {
  if (erro || operador === null || anterior === null) return;
  const segundo = parseFloat(atual);
  const resultado = calcular(anterior, operador, segundo);
  if (resultado === null) {
    erro = true;
    ultimaConta = "";
    anterior = null; operador = null;
    atualizarTela();
    return;
  }
  if (!encadeado) {
    ultimaConta = `${formatar(anterior)} ${SIMBOLOS[operador]} ${formatar(segundo)} =`;
  }
  atual = paraTexto(resultado);
  anterior = null; operador = null;
  recomecar = !encadeado;
  atualizarTela();
}

document.querySelector(".teclas").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;
  if (botao.dataset.num !== undefined) digitar(botao.dataset.num);
  else if (botao.dataset.op) escolherOperador(botao.dataset.op);
  else {
    switch (botao.dataset.acao) {
      case "limpar":  limpar(); break;
      case "apagar":  apagar(); break;
      case "sinal":   inverterSinal(); break;
      case "virgula": virgula(); break;
      case "igual":   igual(); break;
    }
  }
});

document.addEventListener("keydown", (evento) => {
  const tecla = evento.key;
  if (/^[0-9]$/.test(tecla)) digitar(tecla);
  else if (["+", "-", "*", "/"].includes(tecla)) { evento.preventDefault(); escolherOperador(tecla); }
  else if (tecla === "," || tecla === ".") virgula();
  else if (tecla === "Enter" || tecla === "=") { evento.preventDefault(); igual(); }
  else if (tecla === "Backspace") apagar();
  else if (tecla === "Escape" || tecla === "Delete") limpar();
});

atualizarTela();