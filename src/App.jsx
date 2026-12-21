import { useState, useEffect } from 'react'
import './App.css'
import { useClickOutside } from './useClickOutside'
import { encontrarMaterialValido } from './utils/materiaisUtils'
import { supabase } from './supabaseClient'

function App() {
  const [listaAberta, setListaAberta] = useState(false)
  const [nomeBuscado, setNomeBuscado] = useState("")
  const [pesoNota, setPesoNota] = useState("")
  const [materialSelecionado, setMaterialSelecionado] = useState(null)
  const [darkMode, setDarkMode] = useState(true);
  const [materiais, setMateriais] = useState([])

  const materiaisFiltrados = materiais.filter((item) => item.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(nomeBuscado.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")))

  //Chama o Custom Hook diretamente no topo do componente (fora de useEffects)
  const containerRef = useClickOutside(() => {
    setListaAberta(false);

    if (!encontrarMaterialValido(nomeBuscado, materiais)) {
      setNomeBuscado("");
      setMaterialSelecionado(null);
    }
  });

  const resetCampos = () => { setNomeBuscado(""); setPesoNota(""); setMaterialSelecionado(null); setListaAberta(false) };

  // Efeito para alternar entre os modos claro e escuro
  useEffect(() => {

    async function carregarMateriais() {
      const { data, error } = await supabase.from('materiais').select('*')
      if (error) {
        console.error('Erro ao buscar materiais:', error)
      } else {
        // Ajusta o nome da coluna do banco (peso_unit) para o formato que o app usa (pesoUnit)
        const materiaisFormatados = data.map(item => ({
          id: item.id,
          nome: item.nome,
          pesoUnit: Number(item.peso_unit)
        }))
        setMateriais(materiaisFormatados)
      }
    }
    carregarMateriais()
  }, []);


  useEffect(() => {

    if (darkMode) {
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
    }
  }, [darkMode]);

  // Efeito para fechar a lista com a tecla Esc
  useEffect(() => {
    function handlekeyDown(event) {
      if (event.key === 'Escape') {
        setListaAberta(false);
      }
    }

    document.addEventListener('keydown', handlekeyDown);


    return () => {
      document.removeEventListener('keydown', handlekeyDown);
    };

  }, []);

  return (
    <div className="app-container">
      <header>
        <img className="logo" src="./logo.png" alt="Logo" onClick={resetCampos} />
        <div className="header-title">
          <h1>Quantidade NF</h1>
          <p className="subtitle">Calcule a quantidade de materiais na nota fiscal pelo peso</p>
        </div>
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
            role="combobox"
            className={!nomeBuscado ? "destaque" : ""}
            aria-expanded={listaAberta}
            aria-autocomplete="list"
            aria-controls="sugestoes-lista"
            onFocus={() => setListaAberta(true)}
            placeholder="ex: chapa #28 ..."
            value={nomeBuscado}
            onChange={(e) => setNomeBuscado(e.target.value)}
          />

          {listaAberta && (
            <ul id="sugestoes-lista" role="listbox">
              {materiaisFiltrados.length === 0 && <li role="option">Material não encontrado, experimente chapa, tubo ou 24, 22 ...</li>}
              {materiaisFiltrados.map((item) => (
                <li
                  key={item.id}
                  role="option"
                  onClick={() => {
                    setMaterialSelecionado(item)
                    setNomeBuscado(item.nome)
                    setListaAberta(false)
                  }}
                >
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
            className={materialSelecionado && !pesoNota ? "destaque" : ""}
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