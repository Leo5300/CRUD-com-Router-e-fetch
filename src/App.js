import React, { useState } from "react";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login/Login.js";
import Lista from "./pages/Lista/Lista.js";
import Home from "./pages/Home/Home.js";
import Cadastro from "./pages/Cadastro/Cadastro.js";

import NavBar from "./components/NavBar/NavBar.js";

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);


  const handleLogin = (username, password) => {
    if (username === "admin" && password === "123") {
      setIsAuthenticated(true);
    } else {
      alert("Usuário ou Senha Inválidos!");
    }
  };


  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <Router>
      {}
      {isAuthenticated && <NavBar onLogout={handleLogout} />}
      <Routes>
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/" />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />

        <Route
          path="/"
          element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
        />

        <Route
          path="/cadastro"
          element={
            isAuthenticated ? (
              <Cadastro />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/lista"
          element={
            isAuthenticated ? (
              <Lista />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
