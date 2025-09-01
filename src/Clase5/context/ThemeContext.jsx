import { createContext, useState } from "react";

export const ThemeContext = createContext();

const ThemeProvider = ({children}) => {
    const [darkMode, setDarkMode] = useState(false);

    const darkModeToggle = () => {
        setDarkMode(darkMode ? false : true);
    }

    return <ThemeContext.Provider value={{darkMode, darkModeToggle}}>
        {children}
    </ThemeContext.Provider>
}

export default ThemeProvider