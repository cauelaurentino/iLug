import './left.css'
import celular from './assets/images/celular.png';
import casa from './assets/images/casa.png'

export default function Left() {
  return (
    <div className='containerleft'>
        <div className='imgs' >
            <img className='celular' src={celular} alt="Celular" />
            <img className='casa' src={casa} alt="Casa" />
        </div>
    </div>
  );
}