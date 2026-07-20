
import React from 'react';

//Show final result
const Resultado = ({total, cantidad, plazo}) => {
    return ( 
        <div className="resultado">
            <h2>Price:</h2>
            <p>The amount requested is: $ {cantidad}</p>
            <p>Pay in: $ {plazo} Months</p>
            <p>Your monthly payment is: $ {(total / plazo).toFixed(2)}</p>
            <p>Total to pay: $ {(total.toFixed(2))}</p>
        </div>
    );
}
 
export default Resultado;