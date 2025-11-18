import React, { useState } from "react";
import "./Cadastro.css";

function Cadastro() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newContact = { name, phone };

    await fetch("http://localhost:3001/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newContact),
    });

    setName("");
    setPhone("");
  };

  return (
    <div className="cadastro-container">
      <h2>Cadastrar Contato</h2>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

export default Cadastro;
