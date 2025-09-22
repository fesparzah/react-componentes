import MainTitle from './components/layout/Maintitle/Maintitle';
import Layout from './components/layout/Layout/Layout';
import './assets/styles/main.css';

/**
 * Componente App - Aplicación principal
 * @returns {JSX.Element} Aplicación completa
 */
function App() {
  return (
    <>
      {/* Título principal */}
      <MainTitle />
      
      {/* Layout principal con grid */}
      <Layout />
    </>
  );
}

export default App;