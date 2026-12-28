// Variáveis iniciais do jogador
const vidaInicial = 75;
const fomeInicial = 30;
const sedeInicial = 20;

// Limites para fome e sede
const limiteFome = 20;
const limiteSede = 30;

// Danos para fome e sede
const danoFome = 0;
const danoSede = 0;

// Valores de quanto cada ação afeta os atributos do jogador
const beberAgua = 40;
const comerComida = 30;

// Objeto que representa o jogador e seus atributos
const jogador = {
    vida: vidaInicial,
    fome: fomeInicial,
    sede: sedeInicial,
}

// Mensagens
const mensagens = {
    morreu: document.createElement('p').textContent = 'Você morreu!',
    bebendo: document.createElement('p').textContent = 'Você bebeu água.',
    comendo: document.createElement('p').textContent = 'Você comeu comida.',
    sede: document.createElement('p').textContent = 'Você está com sede.',
    fome: document.createElement('p').textContent = 'Você está com fome.',
    saciado: document.createElement('p').textContent = 'Você já está saciado.',
};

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


function mostrarMensagens(texto, classe = '') {
    const p = document.createElement('p');
    p.textContent = texto;
    if (classe) p.classList.add(classe);
    limparMensagens();
    document.getElementById('mensagens').appendChild(p);

    if (historicoMensagens.length >= 5){
        historicoMensagens.shift();
    }

    // Adiciona ao historico
    historicoMensagens.push(texto);
}

// Intervalo de tempo para o tick (em milissegundos)
const tickIntervalo = 1000;

const perdaFome = 5;
const perdaSede = 5;

// Função que será chamada a cada tick para atualizar os atributos do jogador
function tick() {
    jogador.fome -= perdaFome
    jogador.fome = Math.max(jogador.fome, 0)

    jogador.sede -= perdaSede
    jogador.sede = Math.max(jogador.sede, 0)

    if (jogador.fome < limiteFome) {
        jogador.vida -= danoFome;
        jogador.vida = Math.max(jogador.vida, 0);
    } if (jogador.sede < limiteSede) {
        jogador.vida -= danoSede;
        jogador.vida = Math.max(jogador.vida, 0);
    }

    if (jogador.vida <= 0) {
        clearInterval(intervaloId);

        mostrarMensagens(mensagens.morreu, 'txtPerigo');

        btnBeber.disabled = true;
        btnComer.disabled = true;
    }

    if (jogador.sede < limiteSede) {
        mostrarMensagens(mensagens.sede, 'txtPerigo');
    }
    if (jogador.fome < limiteFome) {
        mostrarMensagens(mensagens.fome, 'txtPerigo');
    }

    atualizarTela();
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

    if (jogador.sede >= 100) {
        mostrarMensagens(mensagens.saciado);
    }
});

btnComer.addEventListener('click', () => {
    comer();
    atualizarTela();

    if (jogador.fome >= 100) {
        mostrarMensagens(mensagens.saciado);
    }
});

atualizarTela();
// Iniciar o intervalo de tempo para o tick
const intervaloId = setInterval(tick, tickIntervalo);

function limparMensagens() {
    document.getElementById('mensagens').replaceChildren()
}

// Abertura do modal de histórico de mensagens
const btnhistoricoMensagens = document.getElementById('btnhistoricoMensagens')
const fecharHistorico = document.getElementById('fecharHistorico')
const modalHistoricoMensagens = document.getElementById('modalHistoricoMensagens')

btnhistoricoMensagens.addEventListener('click', () => {
    const conteudo = document.getElementById('conteudoHistorico')
    conteudo.replaceChildren();

    historicoMensagens.forEach(msg => {
        const p = document.createElement('p');
        p.textContent = msg;
        conteudo.appendChild(p);
    })
    
    modalHistoricoMensagens.showModal();
})

// Fechamento do modal de histórico de mensagens
fecharHistorico.addEventListener('click', () => {
    modalHistoricoMensagens.close();
})

// Aparecer conteudo do histórico de mensagens
const historicoMensagens = [];