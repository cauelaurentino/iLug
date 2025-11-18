// LoginForm.jsx
import './right-form.css'
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ADICIONE esta linha

const LoginForm = () => {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate(); // ADICIONE: Inicializa o hook de navegação

  const handleSubmit = (event) => {
    event.preventDefault(); 
    console.log('Tentativa de Login:', { login, senha });
    
    // ** Substitua este bloco pela sua lógica de autenticação real **
    // Se a autenticação for bem-sucedida:
    if (login && senha) { // Exemplo simples
        navigate('/home'); // CHAVE: Navega para a rota "/home"
    } else {
        alert('Preencha os campos de login e senha.');
    }
  };

  return (
    // Reutilizando as classes de estilo do CSS anterior
    <form onSubmit={handleSubmit} className="login-form-container">
      
      {/* Campo de Login */}
      <div className="form-group">
        <label htmlFor="login" className="form-label">
          Login:
        </label>
        <input
          id="login"
          type="text"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          className="form-input"
          required 
        />
      </div>

      {/* Campo de Senha */}
      <div className="form-group">
        <label htmlFor="senha" className="form-label">
          Senha:
        </label>
        <input
          id="senha"
          type="password" 
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="form-input"
          required
        />
      </div>

        <div>
            <p className='txt-main' >Ao entrar, eu concordo com todos os termos da plataforma</p>
        </div>

       <div>
        <button type="submit" className="submit-button">
          ENTRAR
       </button>
       </div>

       <div>
        <button type="submit" className="password-button">
          Esqueci minha 
          Senha
       </button>
       </div>
    </form>
  );
};

export default LoginForm;