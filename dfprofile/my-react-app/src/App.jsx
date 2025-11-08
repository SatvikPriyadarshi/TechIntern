import { useEffect } from 'react';
import Navbar from './components/Navbar';
import GeneralSettings from "./components/GeneralSettings";
import { ThemeProvider, useTheme } from './contexts/ThemeContext.jsx';

const AppContent = () => {
  const { isDarkMode } = useTheme();

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark' : 'light';
  }, [isDarkMode]);

  return (
    <>
      <Navbar />
      <GeneralSettings />
    </>
  );
};

const App = () => (
  <ThemeProvider>
    <AppContent />
  </ThemeProvider>
);

export default App;
