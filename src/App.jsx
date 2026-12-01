import materiais from './data/materiais.json'
import { useState } from 'react'
import './App.css'

function App() {
  const [listaAberta, setListaAberta] = useState(false)
  const [nomeBuscado, setNomeBuscado] = useState("")
  const [pesoNota, setPesoNota] = useState("")
  const [materialSelecionado, setMaterialSelecionado] = useState(null)
  const materiaisFiltrados = materiais.filter((item) => item.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(nomeBuscado.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")))

  return (
    <div className="app-container">
      <header>
        <img src="/logo.png" alt="Logo" /> <h1>Quantidade NF</h1>
      </header>

      <main className="conteudo">
        <div className="busca-wrapper">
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