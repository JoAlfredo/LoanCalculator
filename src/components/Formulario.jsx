
import React, { useState } from 'react';
import { calcularTotal } from '../helpers';

const Formulario = ({cantidad, setCantidad, plazo, setPlazo, setTotal}) => {

    const [error, setError] = useState(false);

    const calcularPrestamo = e => {
        e.preventDefault();
        if (cantidad === 0 || plazo === "") {
            setError(true);
            return;
        }
        setError(false);

        const total = calcularTotal(cantidad, plazo);
        setTotal(total);
    }
     
    //Form for Loan Calulation
    return ( 
        <>
            <form onSubmit={ calcularPrestamo }>
                <div className="column">
                    <div>
                        <label >Loan Amount</label>
                        <input type="number" placeholder='Ex: 3000'
                            onChange={(e) => setCantidad(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Payment Term</label>
                        <select onChange={(e) => setPlazo(e.target.value)}>
                            <option value="">Select</option>
                            <option value="3">3 Months</option>
                            <option value="6">6 Months</option>
                            <option value="12">12 Months</option>
                            <option value="24">24 Months</option>
                        </select>
                    </div>
                </div>
                <div className="btnSubmit">
                    <input type="submit" value="Calculate" />
                </div>
            </form>
            {(error) ? <p className='error'>All fields are required....</p> : ""}
        </>
    );
}
 
export default Formulario;