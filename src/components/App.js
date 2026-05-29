import * as React from "react";
import "../styles/App.css";
import Header from "./Header";
import Calc from "./Calc";

/**
 * Корневой компонент приложения
 * @returns {JSX.Element}
 */
function App() {

    return (
        <>
            <Header />
            <Calc />
        </> );

}
export default App;