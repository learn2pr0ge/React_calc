import * as React from 'react';
import "../styles/calc.css"

let fin_number_str = ""

function Calc() {

    let [number_str, setNumber] = React.useState(0);
    const handleClick = (event) => {
        let number_str = event.target.id;
        setNumber(fin_number_str += number_str);
        let number_array = fin_number_str.split("");
        console.log(number_array);
        console.log(fin_number_str);

            }

    const handleClear = () => {
        setNumber(0);
        fin_number_str = ""
    }

    const handleEqual = () => {
        setNumber(eval(fin_number_str));
        fin_number_str = eval(fin_number_str)
    }

    return (
        <div className="wrapper">
            <div className="calc">
                <div className="display">{ fin_number_str }</div>
                <div className="buttons">
                <button className="button" id="clear" onClick = { handleClear }>C</button>
                <button className="button" id="7" onClick= { handleClick }>7</button>
                <button className="button" id="8" onClick= { handleClick }>8</button>
                <button className="button" id="9" onClick= { handleClick }>9</button>
                <button className="button operator" id="/" onClick= { handleClick }>/</button>
                <button className="button" id="4" onClick= { handleClick }>4</button>
                <button className="button" id="5" onClick= { handleClick }>5</button>
                <button className="button" id="6" onClick= { handleClick }>6</button>
                <button className="button operator" id="*" onClick= { handleClick }>x</button>
                <button className="button" id="1" onClick= { handleClick }>1</button>
                <button className="button" id="2" onClick= { handleClick }>2</button>
                <button className="button" id="3" onClick= { handleClick }>3</button>
                <button className="button operator" id="-" onClick= { handleClick }>-</button>
                    <button className="button operator" id="+" onClick= { handleClick }>+</button>
                <button className="button" id="0" onClick= { handleClick }>0</button>
                <button className="button" id="equal" onClick= { handleEqual }>=</button>
                </div>
            </div>
        </div>
    )
}

export default Calc;