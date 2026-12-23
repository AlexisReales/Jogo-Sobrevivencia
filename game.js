// Variáveis iniciais do jogador
const vidaInicial = 75;
const fomeInicial = 30;
const sedeInicial = 20;

// Limites para fome e sede
const limiteFome = 20;
const limiteSede = 30;

// Danos para fome e sede
const danoFome = 10;
const danoSede = 20;

// Valores de quanto cada ação afeta os atributos do jogador
const beberAgua = 40;
const comerComida = 30;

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

// Botões de ação
const btnBeber = document.getElementById('btnBeber');
const btnComer = document.getElementById('btnComer');

function atualizarTela() {
    vidaPer.textContent = `${jogador.vida}%`;
    fomePer.textContent = `${jogador.fome}%`;
    sedePer.textContent = `${jogador.sede}%`;
}

// Intervalo de tempo para o tick (em milissegundos)
const tickIntervalo = 1000;


// Função que será chamada a cada tick para atualizar os atributos do jogador
function tick() {
    jogador.fome -= 5
    jogador.fome = Math.max(jogador.fome, 0)
    fomePer.textContent = `${jogador.fome}%`;

    jogador.sede -= 5
    jogador.sede = Math.max(jogador.sede, 0)
    sedePer.textContent = `${jogador.sede}%`;

    if (jogador.fome < limiteFome){
        jogador.vida -= danoFome;
        jogador.vida = Math.max(jogador.vida, 0);
        atualizarTela();
    }if (jogador.sede < limiteSede){
        jogador.vida -= danoSede;
        jogador.vida = Math.max(jogador.vida, 0);
        atualizarTela();
    }

   if (jogador.vida <= 0) {
        clearInterval(intervaloId);
        alert('Você morreu!');

        btnBeber.disabled = true;
        btnComer.disabled = true;
    }
}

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

atualizarTela();
// Iniciar o intervalo de tempo para o tick
const intervaloId = setInterval(tick, tickIntervalo);