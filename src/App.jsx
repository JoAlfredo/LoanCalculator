
import React, {useState} from 'react';
import Header from './components/Header.jsx'
import Formulario from './components/Formulario.jsx';
import Resultado from './components/Resultado.jsx';
import Mensaje from './components/Mensaje.jsx';
import './App.css'

function App() {
  const [cantidad, setCantidad] = useState(0);
  const [plazo, setPlazo] = useState("");
  const [total, setTotal] = useState(0);

  let componente;
  if (total === 0) {
    componente = <Mensaje />
  } else {
    componente = <Resultado total={total} cantidad={cantidad} plazo={plazo} />
  }

  return (
    <>
      <Header titulo="Loan Calculator..." />
      
      <div className="container">
        <Formulario 
        cantidad={cantidad} 
        setCantidad={setCantidad} 
        plazo={plazo} 
        setPlazo={setPlazo} 
        setTotal={setTotal}
        />
      </div>

      <div className="mensaje">
        {componente}
      </div>
    </>
  )
}

export default App