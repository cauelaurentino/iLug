import './App.css';
import { Routes, Route } from 'react-router-dom';
// CORREÇÃO: Sobe um nível (../) e entra na pasta home/
import Home from '../homeofc/home.js'; 
import Left from './left.js'; 
import Right from './right.js';

// Componente de Layout para a Tela de Login
function LoginLayout() {
  return (
    <div className="App">
      <div className="container">
        <div className="left-side"><Left/></div>
        <div className="right-side"><Right/></div>
      </div>
    </div>
  );
}

// O App gerencia a troca de telas (Rotas)
function App() {
  return (
    <Routes>
      {/* Rota para o Login */}
      <Route path="/" element={<LoginLayout />} /> 
      
      {/* Rota para a Home */}
      <Route path="/home" element={<Home />} /> 
    </Routes>
  );
}

export default App;