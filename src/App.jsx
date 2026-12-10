import materiais from './data/materiais.json'
import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [listaAberta, setListaAberta] = useState(false)
  const [nomeBuscado, setNomeBuscado] = useState("")
  const [pesoNota, setPesoNota] = useState("")
  const [materialSelecionado, setMaterialSelecionado] = useState(null)
  const materiaisFiltrados = materiais.filter((item) => item.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(nomeBuscado.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")))
  const containerRef = useRef(null)
  const resetCampos = () => { setNomeBuscado(""); setPesoNota(""); setMaterialSelecionado(null); setListaAberta(false) };
  const [darkMode, setDarkMode] = useState(true);

  // Efeito para alternar entre os modos claro e escuro
  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
    }
  }, [darkMode]);

  // Efeito para fechar a lista de materiais ao clicar fora dela ou pressionar a tecla Esc
  useEffect(() => {
    function listaFechadaClique(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setListaAberta(false);

        const textoNormalizado = nomeBuscado
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");

        const materialValido = materiais.find(
          (item) =>
            item.nome
              .toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "") === textoNormalizado);

        if (!materialValido) {
          setNomeBuscado("");
          setMaterialSelecionado(null);
        }
      }
    }

    function listaFechadaEsc(event) {
      if (event.key === 'Escape') {
        setListaAberta(false);
      }
    }

    document.addEventListener('mousedown', listaFechadaClique);
    document.addEventListener('keydown', listaFechadaEsc);

    return () => {
      document.removeEventListener('mousedown', listaFechadaClique);
      document.removeEventListener('keydown', listaFechadaEsc);
    };

  }, [nomeBuscado]);

  return (
    <div className="app-container">
      <header>
        <img className="logo" src="./logo.png" alt="Logo" onClick={resetCampos} /> <h1>Quantidade NF</h1>
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label={darkMode ? "Modo claro" : "Modo escuro"} title={darkMode ? "Modo claro" : "Modo escuro"}>
          {darkMode ? (
            /* Ícone de Sol */
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d38a2b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
          ) : (
            /* Ícone de Lua */
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          )}</button>

      </header>

      <main className="conteudo">
        <div ref={containerRef} className="busca-wrapper">
          <label htmlFor="buscaMaterial">Digite o nome do material:</label>
          <input
            type="text"
            id="buscaMaterial"
            aria-expanded={listaAberta}
            aria-autocomplete="list"
            onFocus={() => setListaAberta(true)}
            placeholder="ex: chapa #28 ..."
            value={nomeBuscado}
            onChange={(e) => setNomeBuscado(e.target.value)}
          />

          {listaAberta && (
            <ul>
              {materiaisFiltrados.length === 0 && <li>Nenhum material encontrado</li>}
              {materiaisFiltrados.map((item) => (
                <li key={item.id} onClick={() => {
                  setMaterialSelecionado(item)
                  setNomeBuscado(item.nome)
                  setListaAberta(false)
                }}>
                  {item.nome}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="peso-wrapper">
          <label htmlFor="pesoNota">Digite o peso da nota:</label>
          <input
            type="number"
            id="pesoNota"
            placeholder="ex: 200kg"
            value={pesoNota}
            onChange={(e) => setPesoNota(e.target.value)}
          />

          {materialSelecionado && materiais.some(m => m.id === materialSelecionado.id) && pesoNota > 0 && (
            <div className="resultado-card">
              <p>
                {`A quantidade na nota é de ${Math.round(pesoNota / materialSelecionado.pesoUnit)} unidades`}
              </p>
            </div>
          )}

        </div>



      </main>

      <footer>
        <p>&copy; Desenvolvido por José Anderson da Silva, 2026.</p>
      </footer>


    </div>
  )

}

export default App