// Variáveis iniciais do jogador
const vidaInicial = 75;
const fomeInicial = 30;
const sedeInicial = 20;

// Limites para fome e sede
const limiteFome = 20;
const limiteSede = 30;

// Objeto que representa o jogador e seus atributos
const Jogador = {
    vida: vidaInicial,
    fome: fomeInicial,
    sede: sedeInicial,
}

const vidaPer = document.getElementById('vidaPer');
const fomePer = document.getElementById('fomePer');
const sedePer = document.getElementById('sedePer');

function atualizarTela() {
    vidaPer.textContent = `${Jogador.vida}%`;
    fomePer.textContent = `${Jogador.fome}%`;
    sedePer.textContent = `${Jogador.sede}%`;
}

atualizarTela();