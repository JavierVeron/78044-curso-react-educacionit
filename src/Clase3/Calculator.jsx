import { useState } from "react"
import CurrencyField from "./CurrencyField";

const Calculator = () => {
    const [value, setValue] = useState(0);
    const [divisa, setDivisa] = useState("");
    const cambio = 1320;

    const handleUSDChange = (valor) => {
        setDivisa("USD");
        setValue(valor);
    }

    const handleARSChange = (valor) => {
        setDivisa("ARS");
        setValue(valor);
    }

    const usdValue = divisa === "ARS" ? parseFloat((value / cambio).toFixed(2)) : value;
    const arsValue = divisa === "USD" ? parseFloat((value * cambio).toFixed(2)) : value;

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1>Calculadora</h1>
                    <CurrencyField divisa={"USD"} value={usdValue} onChange={handleUSDChange} />
                    <CurrencyField divisa={"ARS"} value={arsValue} onChange={handleARSChange} />
                </div>    
            </div>
        </div>
    )
}

export default Calculator