// Dados Estruturados para Componentes Reativos (Array de Objetos)
const biomasData = [
    {
        tag: "Overworld",
        nome: "Florestas de Carvalho Escuro",
        descricao: "Densas e misteriosas, essas florestas criam uma cobertura de folhas tão espessa que permite o surgimento de monstros mesmo durante o dia.",
        meta: "Estrutura Fiel: Mansão do Bosque"
    },
    {
        tag: "Overworld / Raro",
        nome: "Campos de Cogumelos",
        descricao: "O bioma mais seguro do jogo. Absolutamente nenhum mob hostil nasce aqui naturalmente, sendo o refúgio perfeito para sobreviventes.",
        meta: "Criatura Exclusiva: Coguvaca"
    },
    {
        tag: "O Nether",
        nome: "Vale das Almas",
        descricao: "Uma vasta caverna preenchida por fogo azul, névoa densa e blocos de terra das almas. Lar perigoso de Ghasts e Esqueletos.",
        meta: "Geração Principal: Fósseis de Ossos"
    },
    {
        tag: "O End",
        nome: "Ilhas Externas do End",
        descricao: "Estruturas flutuantes estéreis compostas puramente por Pedra do End, separadas por um abismo infinito e repletas de Plantas do Coro.",
        meta: "Estrutura Fiel: Cidades do End"
    }
];

const mobsData = [
    {
        nome: "Creeper",
        tipo: "hostil",
        descricao: "A criatura mais icônica e silenciosa. Aproxima-se furtivamente dos jogadores e explode ao chegar a um raio curto de distância.",
        vida: "20 Pontos (10 Corações)",
        drop: "Pólvora / Disco de Música"
    },
    {
        nome: "Enderman",
        tipo: "neutro",
        descricao: "Criaturas altas e escuras capazes de se teletransportar. Atacam apenas se forem olhados diretamente nos olhos.",
        vida: "40 Pontos (20 Corações)",
        drop: "Pérola do End"
    },
    {
        nome: "Axolote",
        tipo: "passivo",
        descricao: "Habitantes aquáticos das Cavernas Exuberantes. São predadores vorazes contra criaturas marinhas hostis e ajudam o jogador.",
        vida: "14 Pontos (7 Corações)",
        drop: "Efeito de Cura (Buff)"
    }
];

const faqData = [
    {
        pergunta: "Como faço para encontrar com segurança uma Fortaleza do Nether?",
        resposta: "A melhor estratégia envolve construir um portal próximo às coordenadas centrais do Overworld e avançar em linhas retas pelo eixo Z ou X, pois as fortalezas tendem a se alinhar em faixas norte-sul no Nether."
    },
    {
        pergunta: "Por que os Phantoms atacam meu personagem?",
        resposta: "Os Phantoms são criaturas aéreas que surgem no Overworld caso o seu personagem passe mais de 3 dias consecutivos de jogo sem deitar em uma cama para dormir."
    },
    {
        pergunta: "O que determina a raridade de spawn de um mob?",
        resposta: "Fatores como o nível de luz local, o bioma específico e o algoritmo de 'Spawn Cap' regional controlam estritamente o surgimento de novas criaturas ao redor do jogador."
    }
];

// Estado da Aplicação
let currentFontSize = 16;
let currentBiomeIndex = 0;

// Inicialização de Componentes
document.addEventListener("DOMContentLoaded", () => {
    renderBiomes();
    renderMobs();
    renderFAQ();
    initAccessibility();
    initCarousel();
});

// Renderizadores de Componentes Dinâmicos
function renderBiomes() {
    const track = document.getElementById("biomes-carousel");
    track.innerHTML = biomasData.map(biome => `
        <div class="carousel-item">
            <span class="biome-tag">${biome.tag}</span>
            <h3>${biome.nome}</h3>
            <p>${biome.descricao}</p>
            <div class="biome-meta">${biome.meta}</div>
        </div>
    `).join('');
}

function renderMobs() {
    const grid = document.getElementById("mobs-grid");
    grid.innerHTML = mobsData.map(mob => `
        <div class="mob-card">
            <div class="mob-header">
                <h3>${mob.nome}</h3>
                <span class="mob-type type-${mob.tipo}">${mob.tipo.toUpperCase()}</span>
            </div>
            <p>${mob.descricao}</p>
            <div class="mob-stats">
                <div>
                    <span class="stat-label">Pontos de Vida</span>
                    <span class="stat-value">${mob.vida}</span>
                </div>
                <div>
                    <span class="stat-label">Drops Principais</span>
                    <span class="stat-value">${mob.drop}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderFAQ() {
    const container = document.getElementById("faq-accordion");
    container.innerHTML = faqData.map((faq, index) => `
        <div class="accordion-item" data-index="${index}">
            <button class="accordion-trigger" aria-expanded="false">
                <span>${faq.pergunta}</span>
                <span class="accordion-icon">+</span>
            </button>
            <div class="accordion-content">
                <p>${faq.resposta}</p>
            </div>
        </div>
    `).join('');

    // Adiciona Event Listeners do Acordeão
    container.querySelectorAll(".accordion-trigger").forEach(trigger => {
        trigger.addEventListener("click", () => {
            const item = trigger.parentElement;
            const isActive = item.classList.contains("active");
            
            // Fecha todos antes de abrir o atual
            container.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));
            
            if (!isActive) {
                item.classList.add("active");
                trigger.setAttribute("aria-expanded", "true");
            } else {
                trigger.setAttribute("aria-expanded", "false");
            }
        });
    });
}

// Lógica de Lado a Lado do Carrossel
function initCarousel() {
    const track = document.getElementById("biomes-carousel");
    const nextBtn = document.getElementById("next-biome");
    const prevBtn = document.getElementById("prev-biome");
    
    function updateCarousel() {
        const itemWidth = track.querySelector(".carousel-item").clientWidth + 24; // Width + gap
        track.style.transform = `translateX(-${currentBiomeIndex * itemWidth}px)`;
    }

    nextBtn.addEventListener("click", () => {
        const itemsVisible = window.innerWidth > 1024 ? 3 : window.innerWidth > 640 ? 2 : 1;
        if (currentBiomeIndex < biomasData.length - itemsVisible) {
            currentBiomeIndex++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentBiomeIndex > 0) {
            currentBiomeIndex--;
            updateCarousel();
        }
    });

    window.addEventListener("resize", updateCarousel);
}

// Lógica de Acessibilidade (Fonte e Contraste)
function initAccessibility() {
    const btnIncrease = document.getElementById("btn-font-increase");
    const btnDecrease = document.getElementById("btn-font-decrease");
    const btnContrast = document.getElementById("btn-contrast");

    btnIncrease.addEventListener("click", () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            document.documentElement.style.fontSize = `${currentFontSize}px`;
        }
    });

    btnDecrease.addEventListener("click", () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            document.documentElement.style.fontSize = `${currentFontSize}px`;
        }
    });

    btnContrast.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
    });
}