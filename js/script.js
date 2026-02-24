const numero = document.getElementById("numero");
const btn = document.getElementById("btn");
const emoji = ['😉', '😊', '😢', '😂', '🤨'];

numero.style.fontSize ="100px";

btn.addEventListener("click", ()=>{
numero.textContent = emoji[Math.floor(Math.random() * 5)];
clearInterval(auto);
});

const auto = setInterval(() => {
    numero.textContent = emoji[Math.floor(Math.random()*5)];
}, 2000);



//Exercício rápido
const jogos = ["Dino", "Fogo e água", "Scooby-doo", "Fifa", "Saloon"];
const botao = document.getElementById("botao");
const jogo = document.getElementById("jogo");

botao.addEventListener("click", () => {
    jogo.textContent = jogos[2];
    jogo.style.fontSize = "50px";
})
