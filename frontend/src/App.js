import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useState } from "react";

function App() {
  const [userId, setUserId] = useState(1); // default user for demo

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Products userId={userId} />} />
        <Route path="/cart" element={<Cart userId={userId} />} />
        <Route path="/login" element={<Login setUserId={setUserId} />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
