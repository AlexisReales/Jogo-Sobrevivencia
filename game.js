// Variáveis iniciais do jogador
const vidaInicial = 75;
const fomeInicial = 30;
const sedeInicial = 20;

// Objeto que representa o jogador e seus atributos
const jogador = {
    vida: vidaInicial,
    fome: fomeInicial,
    sede: sedeInicial,
}

// Atualizar tela conforme os valores do jogador
const vidaPer = document.getElementById('vidaPer');
const fomePer = document.getElementById('fomePer');
const sedePer = document.getElementById('sedePer');

function atualizarTela() {
    vidaPer.textContent = `${jogador.vida}%`;
    fomePer.textContent = `${jogador.fome}%`;
    sedePer.textContent = `${jogador.sede}%`;
}

atualizarTela();

// Valores de quanto cada ação afeta os atributos do jogador
const beberAgua = 40;
const comerComida = 30;

// Botões de ação
const btnBeber = document.getElementById('btnBeber');
const btnComer = document.getElementById('btnComer');

function beber() {
    if (jogador.sede < 100) {
        jogador.sede += beberAgua;
        jogador.sede = Math.min(jogador.sede, 100);
    }
}

function comer() {
    if (jogador.fome < 100) {
        jogador.fome += comerComida;
        jogador.fome = Math.min(jogador.fome, 100);
    }
}

btnBeber.addEventListener('click', () => {
    beber();
    atualizarTela();
});

btnComer.addEventListener('click', () => {
    comer();
    atualizarTela();
});

// Limites para fome e sede
const limiteFome = 20;
const limiteSede = 30;