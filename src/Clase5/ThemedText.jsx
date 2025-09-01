import { ThemeContext } from "./context/ThemeContext"

const ThemedText = () => {    
    return (
        <ThemeContext.Consumer>
            {(value) => <p className={`${value.darkMode ? "text-white bg-dark" : "text-dark bg-white"} p-5`}>Hola, esto en su Consumer Context!</p>}
        </ThemeContext.Consumer>
    )
}

export default ThemedText