// Frases delicadas e maduras
const phrases = [
    "Algumas cores combinam com certas pessoas.",
    "O roxo nunca foi tão bonito.",
    "Detalhes revelam cuidado.",
    "Há beleza nas coisas calmas.",
    "Nem tudo precisa ser dito.",
    "A suavidade é uma forma de força.",
    "Pequenos momentos, grandes sentimentos.",
    "A elegância está na simplicidade.",
    "Cada cor tem sua própria melodia.",
    "O silêncio também conversa.",
    "Delicadeza é sabedoria disfarçada.",
    "Algumas flores florescem à noite.",
    "A profundidade mora na sutileza.",
    "Tudo que é belo requer paciência.",
    "O tempo pinta as melhores cores."
];

// Frases do gato - mais sutis
const catPhrases = [
    "Miau",
    "Eu gosto de roxo também",
    "Segredos são meus favoritos",
    "Sonhos roxos",
    "Observando em silêncio",
    "Calma é bonito"
];

// Variáveis de controle
let currentPhraseIndex = -1;
let isInteracting = false;
let lastPhraseTime = 0;
const PHRASE_COOLDOWN = 5000; // 5 segundos entre frases

// Elementos DOM - IDs atualizados
const interaction = document.getElementById('interaction');
const words = document.getElementById('words');
const flowers = document.getElementById('flowers');
const cat = document.getElementById('cat');
const catWords = document.getElementById('catWords');
const particles = document.getElementById('particles');
const intro = document.getElementById('intro');

// Inicialização segura
document.addEventListener('DOMContentLoaded', () => {
    // Validar elementos antes de usar
    if (particles && words && flowers && cat && catWords && intro && interaction) {
        createParticles();
        setupInteractions();
        
        // Esconder texto inicial após 8 segundos
        setTimeout(() => {
            intro.style.opacity = '0';
            setTimeout(() => {
                intro.style.display = 'none';
                isInteracting = true;
            }, 1000);
        }, 8000);
    } else {
        console.error('Elementos DOM não encontrados');
    }
});

// Criar partículas de fundo (correção do nome)
function createParticles() {
    const particleCount = 25; // Reduzido para mais sutileza
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'star';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 4 + 's';
        particle.style.animationDuration = (4 + Math.random() * 2) + 's';
        particles.appendChild(particle);
    }
}

// Configurar interações
function setupInteractions() {
    // Clique/toque na área de interação
    interaction.addEventListener('click', handleInteraction);
    interaction.addEventListener('touchstart', handleInteraction);
    
    // Clique no gato
    cat.addEventListener('click', handleCatClick);
    cat.addEventListener('touchstart', handleCatClick);
}

// Lidar com interações principais
function handleInteraction(event) {
    // Evitar cliques no gato
    if (event.target.closest('.cat')) return;
    
    if (!isInteracting) return;
    
    const currentTime = Date.now();
    
    // Criar lírio
    createLily(event.clientX || event.touches[0].clientX, 
               event.clientY || event.touches[0].clientY);
    
    // Mostrar frase se passou tempo suficiente
    if (currentTime - lastPhraseTime > PHRASE_COOLDOWN) {
        showPhrase();
        lastPhraseTime = currentTime;
    }
}

// Criar lírio SVG - mais minimalista
function createLily(x, y) {
    const lily = document.createElement('div');
    lily.className = 'lily';
    lily.style.left = (x - 18) + 'px';
    lily.style.top = (y - 18) + 'px';
    
    // SVG do lírio mais refinado
    lily.innerHTML = `
        <svg width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
            <g transform="translate(18, 18)">
                <!-- Pétalas mais sutis -->
                <ellipse cx="0" cy="-6" rx="4" ry="8" fill="rgba(221, 160, 221, 0.4)" transform="rotate(0)" />
                <ellipse cx="0" cy="-6" rx="4" ry="8" fill="rgba(238, 130, 238, 0.4)" transform="rotate(72)" />
                <ellipse cx="0" cy="-6" rx="4" ry="8" fill="rgba(221, 160, 221, 0.4)" transform="rotate(144)" />
                <ellipse cx="0" cy="-6" rx="4" ry="8" fill="rgba(238, 130, 238, 0.4)" transform="rotate(216)" />
                <ellipse cx="0" cy="-6" rx="4" ry="8" fill="rgba(221, 160, 221, 0.4)" transform="rotate(288)" />
                <!-- Centro mais discreto -->
                <circle cx="0" cy="0" r="2" fill="rgba(255, 255, 255, 0.6)" />
                <circle cx="0" cy="0" r="1" fill="rgba(147, 112, 219, 0.8)" />
            </g>
        </svg>
    `;
    
    flowers.appendChild(lily);
    
    // Remover lírio após animação
    setTimeout(() => {
        lily.remove();
    }, 8000);
}

// Mostrar frase
function showPhrase() {
    // Selecionar frase aleatória sem repetição imediata
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * phrases.length);
    } while (newIndex === currentPhraseIndex && phrases.length > 1);
    
    currentPhraseIndex = newIndex;
    
    const phrase = document.createElement('div');
    phrase.className = 'phrase';
    phrase.textContent = phrases[currentPhraseIndex];
    
    words.appendChild(phrase);
    
    // Remover frase após animação
    setTimeout(() => {
        phrase.remove();
    }, 5000);
}

// Lidar com clique no gato
function handleCatClick(event) {
    event.stopPropagation();
    
    const randomCatPhrase = catPhrases[Math.floor(Math.random() * catPhrases.length)];
    catWords.textContent = randomCatPhrase;
    catWords.classList.add('show');
    
    // Esconder mensagem após 4 segundos
    setTimeout(() => {
        catWords.classList.remove('show');
    }, 4000);
    
    // Animação mais sutil do gato
    cat.style.transform = 'scale(1.02) rotate(2deg)';
    setTimeout(() => {
        cat.style.transform = 'scale(1) rotate(0deg)';
    }, 400);
}

// Prevenir comportamento padrão em mobile
document.addEventListener('touchstart', (e) => {
    if (e.target.closest('.interaction')) {
        e.preventDefault();
    }
}, { passive: false });
