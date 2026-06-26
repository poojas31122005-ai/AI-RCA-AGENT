import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Analysis from "./pages/Analysis";
import Predictions from "./pages/Predictions";
import Reports from "./pages/Reports";
import Copilot from "./pages/Copilot";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/analysis" element={<Analysis />} />

        <Route path="/predictions" element={<Predictions />} />

        <Route path="/reports" element={<Reports />} />

        <Route path="/copilot" element={<Copilot />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;