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

  useEffect(() => {
      if (darkMode) {
        document.body.classList.remove('light');
      } else {
        document.body.classList.add('light');
      }
    }, [darkMode]);

  useEffect(() => {
    function listaFechadaClique(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setListaAberta(false);
      }
    }

    document.addEventListener('mousedown', listaFechadaClique);

    function listaFechadaEsc(event) {
      if (event.key === 'Escape') {
        setListaAberta(false);
      }
    }
    
    document.addEventListener('mousedown', listaFechadaEsc);
    document.addEventListener('keydown', listaFechadaEsc);

    return () => {
      document.removeEventListener('mousedown', listaFechadaClique);
      document.removeEventListener('keydown', listaFechadaEsc);
    };

  }, []);

  return (
    <div className="app-container">
      <header>
        <img className="logo" src="/logo.png" alt="Logo" onClick={resetCampos} /> <h1>Quantidade NF</h1>
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>{darkMode ? "☀️" : "🌙"}</button>

      </header>

      <main className="conteudo">
        <div ref={containerRef} className="busca-wrapper">
          <label htmlFor="buscaMaterial">Digite o nome do material:</label>
          <input
            type="text"
            id="buscaMaterial"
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

          {materialSelecionado && pesoNota > 0 && (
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