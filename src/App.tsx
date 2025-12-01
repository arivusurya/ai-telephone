import "./App.css";
import { Route, Routes } from "react-router-dom";
import AIAgentLanding from "./pages/landing";
import { ThemeProvider } from "./hooks/theme-provider";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Routes>
        <Route path="/" element={<AIAgentLanding />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
