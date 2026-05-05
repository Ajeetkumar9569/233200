import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Priority from "./pages/Priority";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Link to="/">All</Link> |{" "}
        <Link to="/priority">Top</Link>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/priority" element={<Priority />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;