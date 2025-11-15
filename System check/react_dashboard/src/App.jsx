import React, { useContext } from 'react';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Dashboard from './components/Dashboard';

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button className="btn btn-primary mb-2" onClick={toggleTheme}>
      Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
    </button>
  );
} 

export default function App() {
  return (
    <ThemeProvider>
      <div className="container py-3">
        <ThemeToggle />
        <Dashboard />
      </div>
    </ThemeProvider>
  );
}
