const curiosidades = [
  "O Homem-Aranha estreou em agosto de 1962 na revista Amazing Fantasy #15.",
  "Stan Lee e Jack Kirby criaram vários dos personagens mais famosos da editora.",
  "O primeiro filme do Universo Cinematográfico Marvel foi Homem de Ferro, em 2008."
];

const btnCuriosidade = document.getElementById("btn-curiosidade");
const textoCuriosidade = document.getElementById("curiosidade");
let indiceAtual = 0;

btnCuriosidade.addEventListener("click", () => {
  textoCuriosidade.textContent = curiosidades[indiceAtual];
  indiceAtual = (indiceAtual + 1) % curiosidades.length;
});

const form = document.getElementById("form-contato");
const feedback = document.getElementById("feedback");

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (!nome || !email || !mensagem) {
    feedback.textContent = "Preencha todos os campos obrigatórios.";
    feedback.className = "feedback erro";
    return;
  }

  if (!emailValido(email)) {
    feedback.textContent = "Digite um endereço de e-mail válido.";
    feedback.className = "feedback erro";
    return;
  }

  feedback.textContent = `Mensagem enviada com sucesso, ${nome}!`;
  feedback.className = "feedback sucesso";
  form.reset();
});