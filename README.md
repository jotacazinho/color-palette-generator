# 🎨 Color Palette Generator

Um gerador de paletas de cores moderno e interativo com design futurista e animações impressionantes. Perfeito para designers, desenvolvedores e criativos que buscam inspiração de cores.

![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![CSS3](https://img.shields.io/badge/CSS3-Animations-blue)

## ✨ Funcionalidades

### 🎯 Principais
- **Geração Inteligente de Paletas**: Algoritmos que criam paletas harmoniosas baseadas em teoria das cores
- **5 Esquemas de Cores**:
  - Monocromático (mesma matiz, diferentes tons)
  - Análogo (cores adjacentes)
  - Complementar (cores opostas)
  - Triádico (3 cores equidistantes)
  - Aleatório (surpresa total!)
  
### 💾 Gerenciamento
- **Salvar Paletas**: Salve suas paletas favoritas no navegador
- **Copiar Cores**: Clique em qualquer cor para copiar o código HEX
- **Histórico Persistente**: Suas paletas ficam salvas mesmo fechando o navegador

### ⚡ Interatividade
- **Animações Suaves**: Transições e efeitos visuais impressionantes
- **Efeitos de Partículas**: Explosão de cores ao gerar paletas
- **Atalhos de Teclado**:
  - `Espaço` - Gerar nova paleta
  - Clique em cores - Copiar código HEX
  
### 🎨 Design
- **Tema Futurista Escuro**: Visual moderno e profissional
- **Cards com Hover**: Informações de HEX e RGB ao passar o mouse
- **Totalmente Responsivo**: Funciona perfeitamente em mobile, tablet e desktop
- **Gradientes e Glows**: Efeitos visuais de alta qualidade

## 🚀 Como Usar

### Instalação Local
1. Clone ou baixe os arquivos
2. Certifique-se de que `index.html`, `style.css` e `script.js` estão na mesma pasta
3. Abra `index.html` no navegador

### Uso Básico
1. **Gerar Paleta**: Clique em "Gerar Nova Paleta" ou pressione `Espaço`
2. **Copiar Cor**: Clique em qualquer cor para copiar o código HEX
3. **Salvar Paleta**: Gostou? Clique em "Salvar Paleta" para guardar
4. **Ver Detalhes**: Passe o mouse sobre uma cor para ver HEX e RGB

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e moderna
- **CSS3**: 
  - Variáveis CSS para temas
  - Grid e Flexbox para layouts
  - Animações e transições avançadas
  - Gradientes e sombras
  - Backdrop filters
- **JavaScript ES6+**:
  - Teoria das cores (HSL, RGB, HEX)
  - LocalStorage para persistência
  - Clipboard API para copiar
  - Event listeners e delegação
  - Algoritmos de geração de cores

## 📖 Algoritmos de Cores

### Conversão HSL → HEX
O projeto usa o espaço de cores HSL (Hue, Saturation, Lightness) para gerar paletas harmoniosas:

```javascript
// Exemplo: Paleta Monocromática
baseHue = 220 (azul)
cores = [
  HSL(220, 50%, 30%),  // Azul escuro
  HSL(220, 60%, 40%),  // Azul médio-escuro
  HSL(220, 70%, 50%),  // Azul médio
  HSL(220, 80%, 60%),  // Azul médio-claro
  HSL(220, 90%, 70%)   // Azul claro
]
```

### Esquemas de Cores

**Monocromático**: Variações de uma única cor
```
Mesma matiz + diferentes saturações e luminosidades
```

**Análogo**: Cores vizinhas no círculo cromático
```
BaseHue, BaseHue+30°, BaseHue+60°, BaseHue+90°, BaseHue+120°
```

**Complementar**: Cores opostas
```
BaseHue e (BaseHue + 180°)
```

**Triádico**: Três cores igualmente espaçadas
```
BaseHue, BaseHue+120°, BaseHue+240°
```

## 💡 Casos de Uso

### Para Designers
- Criar paletas para branding
- Explorar combinações de cores
- Exportar cores para design systems

### Para Desenvolvedores
- Escolher cores para interfaces
- Gerar temas para aplicações
- Inspiração para gradientes

### Para Marketing
- Cores para campanhas
- Paletas para redes sociais
- Harmonia visual em materiais

## 🎯 Recursos Avançados

### LocalStorage
```javascript
// As paletas são salvas automaticamente
savedPalettes = [
  {
    id: 1234567890,
    colors: ['#ff6b6b', '#4ecdc4', ...],
    date: '2026-01-29T...'
  }
]
```

### Clipboard API
```javascript
// Copiar cor com um clique
navigator.clipboard.writeText(color)
```

### Efeitos de Partículas
```javascript
// Partículas coloridas ao gerar paletas
createParticles(x, y) // 12 partículas animadas
```

## 🎨 Personalização

### Alterar Número de Cores
No `script.js`, linha ~32:
```javascript
// Altere o loop para gerar mais/menos cores
for (let i = 0; i < 5; i++) { // Mude o 5 para quantas cores quiser
```

### Adicionar Novos Esquemas
```javascript
case 'meuEsquema':
    // Seu algoritmo aqui
    colors.push(generateColor());
    break;
```

### Customizar Tema
No `style.css`, altere as variáveis:
```css
:root {
    --primary: #6366f1;      /* Cor principal */
    --background: #0a0e1a;   /* Fundo */
    --text: #e2e8f0;         /* Texto */
}
```

## 📱 Responsividade

### Desktop (> 768px)
- Grid de 5 colunas
- Cards grandes (aspect-ratio 1:1)
- Todas as features habilitadas

### Tablet (768px - 480px)
- Grid adaptativo
- Cards médios
- Layout otimizado

### Mobile (< 480px)
- Grid 2 colunas
- Cards compactos
- Touch-friendly

## 🔮 Recursos Futuros

- [ ] Exportar paleta como imagem
- [ ] Gerar paleta a partir de imagem
- [ ] Compartilhar paleta via URL
- [ ] Mais esquemas de cores (split-complementary, tetradic)
- [ ] Ajuste fino de cores individual
- [ ] Modo claro/escuro
- [ ] Integração com APIs de cores

## 🐛 Bugs Conhecidos

Nenhum bug conhecido no momento! 🎉

## 📄 Licença

Este projeto é de código aberto. Sinta-se livre para usar, modificar e distribuir!

## 👨‍💻 Autor

**Desenvolvido com 🎨 por [@jotacazinho](https://github.com/jotacazinho)**

---

## 🙏 Agradecimentos

Obrigado por usar o Color Palette Generator! Se você gostou, considere:
- ⭐ Dar uma estrela no projeto
- 🐛 Reportar bugs
- 💡 Sugerir novas funcionalidades
- 🤝 Contribuir com código

---

**Divirta-se criando paletas incríveis! 🎨✨**
