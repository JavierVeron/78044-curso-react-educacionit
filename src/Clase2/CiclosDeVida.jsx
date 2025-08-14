import { useEffect, useState } from "react";

const CiclosDeVida = ({mensaje}) => {
    const [teamMessi, setTeamMessi] = useState(0);
    const [teamCR7, setTeamCR7] = useState(0);

    const incrementarMessi = () => {
        setTeamMessi(teamMessi + 1);
    }

    const incrementarCR7 = () => {
        setTeamCR7(teamCR7 + 1);
    }

    console.log("#1 - Montaje del Componente");

    // Opción #1 => con dependencias vacías, se ejecuta 1 sola vez
    useEffect(() => {
        console.log("#2 - Actualización del Componente");

        return () => {
            console.log("#3 - Desmontaje del Componante");
        }
    }, []);

    // Opción #2 => especificando una o varias dependencias, va a estar atento a los cambios de los estados o props que yo pase en el array
    /* useEffect(() => {
        console.log("#2 - Actualización del Estado de Messi!");
    }, [teamMessi]);

    useEffect(() => {
        console.log("#2 - Actualización del Estado de CR7!");
    }, [teamCR7]); */

    /* useEffect(() => {
        console.log("#2 - Actualización del Estado de Messi y CR7!");
    }, [teamMessi, teamCR7]); */

    // Opción #3 => sin dependencias, está atento a cualquier cambio de cualquier prop o estado
    /* useEffect(() => {
        console.log("#2 - Actualización del Estado de Messi y CR7!");
    }); */
    

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <h1>Ciclos de Vida</h1>
                    <p>Team Messi: ❤️{teamMessi} <button className="btn btn-primary" onClick={incrementarMessi}>Dar Like</button></p>
                    <p>Team CR7: ❤️{teamCR7} <button className="btn btn-primary" onClick={incrementarCR7}>Dar Like</button></p>
                    <p>{mensaje}</p>
                </div>
            </div>
        </div>
    )
}

export default CiclosDeVida