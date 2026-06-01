import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CheckRisk from './pages/CheckRisk';
import Result from './pages/Result';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/check-risk" element={<CheckRisk />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;