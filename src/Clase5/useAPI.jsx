import { useEffect, useState } from "react";

const useAPI = (url) => {
    const [resultado, setResultado] = useState([]);    

    useEffect(() => {        
        fetch(url)
        .then(respuesta => respuesta.json())
        .then(datos => {
            setResultado(datos)
        })
    })

    return resultado;
}

export default useAPI