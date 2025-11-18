import './right.css'
import LoginForm from '../login/right-form'; // Importa o formulário de login
import logo from './assets/images/logo.png'

export default function Right() {
    return (
    <div className='right'>
        <div className='elements'>
            <header>
                <img className='img-header' src={logo} alt='logo'/>
                <p className='txt-header'>ilug.com.br</p>
            </header>

            <main>
                <LoginForm />
            </main>

        </div>
    </div>
    )
}