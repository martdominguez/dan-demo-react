import Sidebar1 from './components/layout/Sidebar1'
import Main1 from './components/layout/Main1'
import './App.css'
import LigaPage from './pages/ligas/LigaPage';


const paginas = [
  { id:1,
    componente: <LigaPage />
  }
];

function App() {
  const currentPage = paginas[0];
  return (
    <div className="app">
      <Sidebar1 />
      {currentPage.componente}
    </div>
  )
}

export default App
