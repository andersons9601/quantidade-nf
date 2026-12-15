# Quantidade NF

Ferramenta web desenvolvida em **React** e **Vite** para cálculo rápido e preciso de quantidades de materiais a partir do peso em notas fiscais.

##  Funcionalidades

- **Busca Inteligente de Materiais**: Filtro robusto com normalização (ignora acentos e maiúsculas/minúsculas).
- **Base de Dados Completa**: Lista integrada com mais de 60 itens oficiais (chapas, tubos e perfis com pesos unitários precisos).
- **Experiência de Usuário (UX) Refinada**:
  - Fechamento automático da lista ao clicar fora (via Custom Hook `useClickOutside`) ou pressionar **ESC**.
  - Validação automática de itens válidos.
  - Animações suaves de transição (`fadeIn`) e efeitos visuais modernos (`hover` com elevação e sombra).
- **Modo Claro / Escuro (Dark & Light Theme)**: Alternância dinâmica de tema com ícones SVG customizados.
- **Acessibilidade (A11y)**: Atributos WAI-ARIA integrados para suporte a leitores de tela e navegação por teclado.

##  Tecnologias Utilizadas

- **React** (Componentes, Hooks customizados e gerenciamento de estado)
- **Vite** (Build e empacotamento ultrarrápido)
- **CSS3** (Variáveis, Flexbox, Grid e Animações)
- **GitHub Pages** (Deploy automatizado)

##  Como rodar o projeto localmente

**1. Clone o repositório:**
   ```bash
   git clone https://github.com/andersons9601/quantidade-nf.git
   ```

**2. Instale as dependências:**
   ```bash
   npm install
```

**3. Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

<div align="center"> 
<br>
<br>
Desenvolvido por <b>José Anderson da Silva</b> (2026).
</div>
  