import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'

// TODO: importar as páginas aqui
// import { ProdutosPage } from './pages/ProdutosPage'
// import { NovoProdutoPage } from './pages/NovoProdutoPage'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        {/* TODO: adicionar as rotas aqui */}
        <Route path="/" element={<h2 style={{ padding: '32px' }}>Olá! Configure suas rotas em App.jsx 🚀</h2>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
