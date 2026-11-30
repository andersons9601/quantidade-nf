# Notas de Desenvolvimento e Contexto — `quantidade-nf`

## 👤 Contexto do Desenvolvedor
- **Nome:** José Anderson da Silva (38 anos, transição de carreira para Dev Frontend).
- **Experiência prévia:** 15+ anos na indústria metalúrgica (CAD, CNC, levantamentos de requisitos, orçamentos, ERP Odoo) + graduação em ADS e Publicidade/Propaganda + UX Design.
- **Gestão de energia (Fibromialgia):** Melhor janela cognitiva pela **manhã**. Sessões curtas e práticas (35–40 min) + caminhada leve. Foco em **lógica, padrões e baixo atrito**, sem tentar decorar sintaxe ou estudar vários assuntos ao mesmo tempo.

---

## 🎯 Objetivo do Projeto (MVP V1.0)
Aplicativo web **Mobile-First** (React + Vite + JavaScript) para calcular a quantidade aproximada de chapas, tubos e perfis a partir do peso total da Nota Fiscal:
- **Regra de negócio:** `Math.round(pesoNota / pesoUnit)` (arredondamento ao inteiro mais próximo devido à variação natural de espessura do aço).
- **Decisões de escopo V1.0:** Manter 100% em React + `.json` local para deploy rápido e gratuito (sem backend Java ou Supabase na V1).

---

## ✅ O que já está construído
1. **Setup & Git:** Projeto React + Vite estruturado na raiz do repositório `quantidade-nf`, conectado ao GitHub (`origin main`), com `src/index.css` limpo (`* { box-sizing: border-box; }`).
2. **Dados (`src/data/materiais.json`):** Estrutura `[ { id, nome, pesoUnit } ]` validada com 3 itens de teste.
3. **Lógica (`src/App.jsx`):**
   - Estados (`useState`): `listaAberta`, `nomeBuscado`, `pesoNota`, `materialSelecionado`.
   - Estado derivado (`const materiaisFiltrados`) usando `.filter().toLowerCase().includes()`.
   - Acessibilidade com `<label htmlFor>` ligado ao `id` dos inputs.
   - Dropdown renderizado com `.map()` e `key={item.id}`, fechando ao selecionar (`onClick`).
   - Exibição condicional do cálculo dentro de `.resultado-card` (`materialSelecionado && pesoNota > 0`).
4. **Visual (`src/App.css`):**
   - Fonte **Open Sans**, fundo cinza metálico em gradiente, inputs verde-água escuro (`#0f766e`) formato pílula (`border-radius: 9999px`).
   - Dropdown flutuante (`position: relative/absolute`, `z-index: 10`, `max-height: 220px`, `overflow-y: auto`, `li` separado de `li:hover`).
   - Layout com `<header>`, `<main className="conteudo">` (`flex: 1`) e `<footer>` ocupando 100% da largura.

---

## 📌 Próximos Passos Imediatos (V1.0)
1. **[Em andamento - CSS]:** Confirmar `width: 100%; max-width: 440px;` em `.conteudo` (com `@media (min-width: 768px)` para `600px`) e `color: #ffffff;` no `input` para diferenciar texto digitado do placeholder `#a7f3d0`.
2. **[UX da busca]:** Limpar `materialSelecionado` ao editar o texto da busca (`onChange`) e exibir aviso amigável se `materiaisFiltrados.length === 0`.
3. **[Dados reais]:** Converter as ~60 linhas de `Materiais.xlsx` para `src/data/materiais.json` (diferenciando nomes repetidos como os 3 `Tubo 50x30mm` pela espessura `#16`, `#18`, `#20`).
4. **[Vitrine]:** Adicionar ícone/logo simples no `<header>`, criar `README.md` contando o problema real resolvido e publicar no **GitHub Pages**.

---

## 🗂️ Backlog V2.0 (Fazer só depois que a V1.0 estiver no ar!)
- Migrar `materiais.json` para banco de dados no **Supabase**.
- Permitir adicionar vários itens da mesma NF com soma total e botão de impressão (`@media print`).
- Alternância de **Modo Claro** (*Light Mode*).
- Próximo projeto de portfólio: Catálogo digital de móveis com visualização 3D.