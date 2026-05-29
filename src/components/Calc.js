import * as React from 'react';
import { calculate } from '../utils/calculator';
import "../styles/calc.css"

/**
 * Компонент калькулятора с дисплеем и кнопками
 * @returns {JSX.Element}
 */
function Calc() {
    const [expression, setExpression] = React.useState('');
    const [error, setError] = React.useState('');

    /**
     * Добавляет символ в выражение при клике на кнопку
     * @param {React.MouseEvent<HTMLButtonElement>} event
     */
    const handleClick = (event) => {
        const value = event.target.id;
        setError('');
        setExpression(prev => prev + value);
    };

    /**
     * Очищает выражение и ошибку
     */
    const handleClear = () => {
        setExpression('');
        setError('');
    };

    /**
     * Удаляет последний символ (или пару ()/**) из выражения
     */
    const handleBackspace = () => {
        setExpression(prev => prev.slice(0, -1));
        setError('');
    };

    /**
     * Вычисляет результат выражения
     */
    const handleEqual = () => {
        try {
            const result = calculate(expression);
            const formatted = Number.isInteger(result) ? result.toString() : parseFloat(result.toFixed(10)).toString();
            setExpression(formatted);
            setError('');
        } catch (err) {
            setError(err.message);
            setExpression('');
        }
    };

    return (
        <div className="wrapper">
            <div className="calc">
                <div className="display">
                    {error ? <span className="error">{error}</span> : expression || '0'}
                </div>
                <div className="buttons">
                    <button className="button" id="clear" onClick={handleClear}>C</button>
                    <button className="button power" id="**" onClick={handleClick}>^</button>
                    <button className="button factorial" id="!" onClick={handleClick}>n!</button>
                    <button className="button backspace" id="backspace" onClick={handleBackspace}>⌫</button>

                    <button className="button" id="7" onClick={handleClick}>7</button>
                    <button className="button" id="8" onClick={handleClick}>8</button>
                    <button className="button" id="9" onClick={handleClick}>9</button>
                    <button className="button operator" id="/" onClick={handleClick}>/</button>

                    <button className="button" id="4" onClick={handleClick}>4</button>
                    <button className="button" id="5" onClick={handleClick}>5</button>
                    <button className="button" id="6" onClick={handleClick}>6</button>
                    <button className="button operator" id="*" onClick={handleClick}>x</button>

                    <button className="button" id="1" onClick={handleClick}>1</button>
                    <button className="button" id="2" onClick={handleClick}>2</button>
                    <button className="button" id="3" onClick={handleClick}>3</button>
                    <button className="button operator" id="-" onClick={handleClick}>-</button>

                    <button className="button operator" id="+" onClick={handleClick}>+</button>
                    <button className="button" id="0" onClick={handleClick}>0</button>
                    <button className="button" id="()" onClick={handleClick}>()</button>
                    <button className="button equal" id="equal" onClick={handleEqual}>=</button>
                </div>
            </div>
        </div>
    );
}

export default Calc;
