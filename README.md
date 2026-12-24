# Quantidade NF

Ferramenta web desenvolvida em **React** e **Vite** para cálculo rápido e preciso de quantidades de materiais a partir do peso em notas fiscais.

Link do protótipo no **Figma**: https://www.figma.com/proto/n198nhbG2ef13FwqHyn7GB/quantidade-nf?node-id=0-1&t=gLajIBwwTtPHLLA9-1

##  Funcionalidades

- **Banco de Dados em Nuvem (Supabase)**: Lista completa de materiais gerenciada dinamicamente via PostgreSQL na nuvem (com segurança RLS configurada).
- **Busca Inteligente de Materiais**: Filtro robusto com normalização (ignora acentos e maiúsculas/minúsculas).
- **Experiência de Usuário (UX) Refinada**:
  - Fechamento automático da lista ao clicar fora (via Custom Hook modular `useClickOutside`) ou pressionar **ESC**.
  - Validação automática de itens válidos.
  - Animações suaves de transição (`fadeIn`) e efeitos visuais modernos (`hover` com elevação e sombra).
- **Modo Claro / Escuro (Dark & Light Theme)**: Alternância dinâmica de tema com ícones SVG customizados.
- **Acessibilidade (A11y)**: Atributos WAI-ARIA integrados para suporte completo a leitores de tela e navegação por teclado.

##  Tecnologias Utilizadas

- **React** (Componentes, Hooks customizados e gerenciamento de estado assíncrono)
- **Vite** (Build e empacotamento ultrarrápido)
- **Supabase / PostgreSQL** (Backend as a Service e banco de dados relacional)
- **CSS3** (Flexbox, Grid, Variáveis e Animações)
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

**3. Edite o arquivo src/supabaseClient.js com as suas credenciais do Supabase**
   ```bash
   import { createClient } from '@supabase/supabase-js'
   export const supabase = createClient('SUA_URL', 'SUA_CHAVE_ANON')
```

**4. Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

**Manutenção e Nuvem (Supabase)**
O projeto utiliza o Supabase como banco de dados relacional. Para manter o plano gratuito sempre ativo (evitando a pausa por inatividade de 7 dias), o repositório conta com um **GitHub Action** automatizado (`keep-alive.yml`) que realiza pings periódicos na API.

<div align="center"> 
<br>
<br>
Desenvolvido por <b>José Anderson da Silva</b> (2026).
</div>
  