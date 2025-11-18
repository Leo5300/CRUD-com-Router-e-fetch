import React, { useState, useEffect } from "react";
import "./Lista.css";

function Lista() {
  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/contacts")
      .then((res) => res.json())
      .then((data) => setContacts(data));
  }, []);

  const handleSave = async (id) => {
    await fetch(`http://localhost:3001/contacts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName, phone: newPhone }),
    });
    setContacts(
      contacts.map((c) =>
        c.id === id ? { ...c, name: newName, phone: newPhone } : c
      )
    );
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:3001/contacts/${id}`, { method: "DELETE" });
    setContacts(contacts.filter((c) => c.id !== id));
  };

  return (
    <div className="lista-container">
      <h2>Lista de Contatos</h2>
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            {editingId === contact.id ? (
              <>
                <input value={newName} onChange={(e) => setNewName(e.target.value)} />
                <input value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
                <button onClick={() => handleSave(contact.id)}>Salvar</button>
              </>
            ) : (
              <>
                {contact.name} - {contact.phone}
                <button onClick={() => { setEditingId(contact.id); setNewName(contact.name); setNewPhone(contact.phone); }}>Editar</button>
                <button onClick={() => handleDelete(contact.id)}>Deletar</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Lista;
