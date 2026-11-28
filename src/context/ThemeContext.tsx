import React, { createContext, useContext, useEffect, useState } from 'react'

export type ThemeMode = 'light' | 'blueprint'

interface ThemeContextValue {
  theme: ThemeMode
  isBlueprint: boolean
  toggleTheme: () => void
  setTheme: (mode: ThemeMode) => void
}

const STORAGE_KEY = 'ayush-portfolio-theme'

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  isBlueprint: false,
  toggleTheme: () => {},
  setTheme: () => {},
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light'
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return saved === 'blueprint' ? 'blueprint' : 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme])

  const setTheme = (mode: ThemeMode) => setThemeState(mode)
  const toggleTheme = () => setThemeState((prev) => (prev === 'light' ? 'blueprint' : 'light'))

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isBlueprint: theme === 'blueprint',
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
