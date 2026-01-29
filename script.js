// Variáveis globais
let currentPalette = [];
let savedPalettes = [];

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadSavedPalettes();
    generatePalette();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    document.getElementById('generateBtn').addEventListener('click', generatePalette);
    document.getElementById('saveBtn').addEventListener('click', savePalette);
    
    // Atalho de teclado - Espaço para gerar nova paleta
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
            e.preventDefault();
            generatePalette();
        }
    });
}

// Gerar paleta de cores
function generatePalette() {
    const paletteEl = document.getElementById('palette');
    paletteEl.innerHTML = '';
    currentPalette = [];
    
    // Escolher esquema de cores aleatório
    const schemes = ['monochromatic', 'analogous', 'complementary', 'triadic', 'random'];
    const scheme = schemes[Math.floor(Math.random() * schemes.length)];
    
    const colors = generateColorScheme(scheme);
    
    colors.forEach((color, index) => {
        currentPalette.push(color);
        const colorCard = createColorCard(color, index);
        paletteEl.appendChild(colorCard);
    });
}

// Gerar esquema de cores
function generateColorScheme(scheme) {
    const baseHue = Math.floor(Math.random() * 360);
    const colors = [];
    
    switch (scheme) {
        case 'monochromatic':
            // Mesma matiz, diferentes saturações e luminosidades
            for (let i = 0; i < 5; i++) {
                const saturation = 50 + (i * 10);
                const lightness = 30 + (i * 10);
                colors.push(hslToHex(baseHue, saturation, lightness));
            }
            break;
            
        case 'analogous':
            // Cores adjacentes no círculo cromático
            for (let i = 0; i < 5; i++) {
                const hue = (baseHue + (i * 30)) % 360;
                const saturation = 60 + Math.random() * 20;
                const lightness = 50 + Math.random() * 20;
                colors.push(hslToHex(hue, saturation, lightness));
            }
            break;
            
        case 'complementary':
            // Cores opostas no círculo cromático
            const complementary = (baseHue + 180) % 360;
            for (let i = 0; i < 5; i++) {
                const hue = i < 3 ? baseHue : complementary;
                const saturation = 60 + Math.random() * 20;
                const lightness = 40 + Math.random() * 30;
                colors.push(hslToHex(hue, saturation, lightness));
            }
            break;
            
        case 'triadic':
            // Três cores igualmente espaçadas
            for (let i = 0; i < 5; i++) {
                const hue = (baseHue + (i * 120)) % 360;
                const saturation = 60 + Math.random() * 20;
                const lightness = 45 + Math.random() * 25;
                colors.push(hslToHex(hue, saturation, lightness));
            }
            break;
            
        default:
            // Cores aleatórias
            for (let i = 0; i < 5; i++) {
                colors.push(generateRandomColor());
            }
    }
    
    return colors;
}

// Converter HSL para HEX
function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;
    
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c / 2;
    
    let r = 0, g = 0, b = 0;
    
    if (0 <= h && h < 60) {
        r = c; g = x; b = 0;
    } else if (60 <= h && h < 120) {
        r = x; g = c; b = 0;
    } else if (120 <= h && h < 180) {
        r = 0; g = c; b = x;
    } else if (180 <= h && h < 240) {
        r = 0; g = x; b = c;
    } else if (240 <= h && h < 300) {
        r = x; g = 0; b = c;
    } else if (300 <= h && h < 360) {
        r = c; g = 0; b = x;
    }
    
    r = Math.round((r + m) * 255);
    g = Math.round((g + m) * 255);
    b = Math.round((b + m) * 255);
    
    return rgbToHex(r, g, b);
}

// Gerar cor aleatória
function generateRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return rgbToHex(r, g, b);
}

// Converter RGB para HEX
function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(x => {
        const hex = x.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    }).join('');
}

// Converter HEX para RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// Criar card de cor
function createColorCard(color, index) {
    const card = document.createElement('div');
    card.className = 'color-card';
    card.style.backgroundColor = color;
    
    const rgb = hexToRgb(color);
    
    card.innerHTML = `
        <div class="color-info">
            <div class="color-hex">${color.toUpperCase()}</div>
            <div class="color-rgb">RGB(${rgb.r}, ${rgb.g}, ${rgb.b})</div>
        </div>
        <div class="copy-indicator">Copiado!</div>
    `;
    
    card.addEventListener('click', () => copyColor(color, card));
    
    return card;
}

// Copiar cor
function copyColor(color, element) {
    navigator.clipboard.writeText(color).then(() => {
        // Mostrar indicador no card
        const indicator = element.querySelector('.copy-indicator');
        indicator.classList.add('show');
        setTimeout(() => {
            indicator.classList.remove('show');
        }, 1000);
        
        // Mostrar toast
        showToast(`Cor ${color.toUpperCase()} copiada!`);
    });
}

// Mostrar toast
function showToast(message) {
    const toast = document.getElementById('toast');
    const messageEl = document.getElementById('toastMessage');
    
    messageEl.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// Salvar paleta
function savePalette() {
    if (currentPalette.length === 0) {
        showToast('Gere uma paleta primeiro!');
        return;
    }
    
    const palette = {
        id: Date.now(),
        colors: [...currentPalette],
        date: new Date().toISOString()
    };
    
    savedPalettes.unshift(palette);
    localStorage.setItem('savedPalettes', JSON.stringify(savedPalettes));
    
    renderSavedPalettes();
    showToast('Paleta salva com sucesso!');
}

// Deletar paleta
function deletePalette(id) {
    savedPalettes = savedPalettes.filter(p => p.id !== id);
    localStorage.setItem('savedPalettes', JSON.stringify(savedPalettes));
    renderSavedPalettes();
    showToast('Paleta removida!');
}

// Carregar paletas salvas
function loadSavedPalettes() {
    const saved = localStorage.getItem('savedPalettes');
    if (saved) {
        savedPalettes = JSON.parse(saved);
        renderSavedPalettes();
    }
}

// Renderizar paletas salvas
function renderSavedPalettes() {
    const savedList = document.getElementById('savedList');
    
    if (savedPalettes.length === 0) {
        savedList.innerHTML = `
            <div class="empty-saved">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                    <polyline points="17 21 17 13 7 13 7 21"/>
                    <polyline points="7 3 7 8 15 8"/>
                </svg>
                <p>Nenhuma paleta salva ainda</p>
            </div>
        `;
        return;
    }
    
    savedList.innerHTML = '';
    
    savedPalettes.forEach(palette => {
        const item = document.createElement('div');
        item.className = 'saved-palette-item';
        
        const colorsHTML = palette.colors.map(color => 
            `<div class="saved-color" style="background-color: ${color}" 
                  onclick="copyColor('${color}', this.parentElement.parentElement)"
                  title="Clique para copiar ${color}"></div>`
        ).join('');
        
        const date = new Date(palette.date);
        const dateStr = date.toLocaleDateString('pt-BR');
        
        item.innerHTML = `
            <div class="saved-palette-colors">
                ${colorsHTML}
            </div>
            <div class="saved-palette-actions">
                <button class="btn-delete" onclick="deletePalette(${palette.id})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path>
                    </svg>
                </button>
            </div>
        `;
        
        savedList.appendChild(item);
    });
}

// Adicionar efeitos de partículas ao clicar no botão gerar
document.getElementById('generateBtn').addEventListener('click', function(e) {
    createParticles(e.clientX, e.clientY);
});

function createParticles(x, y) {
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'];
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 12;
        const velocity = 2 + Math.random() * 2;
        
        let posX = 0;
        let posY = 0;
        let opacity = 1;
        
        const animate = () => {
            posX += Math.cos(angle) * velocity;
            posY += Math.sin(angle) * velocity;
            opacity -= 0.02;
            
            particle.style.transform = `translate(${posX}px, ${posY}px)`;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
}

// Log de boas-vindas
console.log('%c🎨 Color Palette Generator', 'color: #6366f1; font-size: 24px; font-weight: bold;');
console.log('%c💼 Desenvolvido por @jotacazinho', 'color: #94a3b8; font-size: 14px;');
console.log('%c⌨️ Pressione Espaço para gerar nova paleta!', 'color: #6366f1; font-size: 12px;');
