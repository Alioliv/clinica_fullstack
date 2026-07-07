import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()

// Feature: Dark Mode
// Contexto responsável por controlar o tema (claro/escuro) da aplicação.
// A escolha do usuário é salva no localStorage para persistir entre sessões,
// e a classe "dark" é aplicada no <html> — é essa classe que o Tailwind v4
// usa (via @custom-variant configurado no index.css) para aplicar os
// estilos "dark:" espalhados pelos componentes.
export const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem('theme')
        if (saved) return saved === 'dark'
        // se o usuário nunca escolheu, respeita a preferência do sistema operacional
        return window.matchMedia('(prefers-color-scheme: dark)').matches
    })

    useEffect(() => {
        const root = document.documentElement
        if (isDark) {
            root.classList.add('dark')
        } else {
            root.classList.remove('dark')
        }
        localStorage.setItem('theme', isDark ? 'dark' : 'light')
    }, [isDark])

    const toggleTheme = () => setIsDark((prev) => !prev)

    return (
        <ThemeContext.Provider value={{ isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

// hook customizado para consumir o contexto, no mesmo padrão do useAuth()
export const useTheme = () => useContext(ThemeContext)
