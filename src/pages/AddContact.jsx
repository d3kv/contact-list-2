import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

const AGENDA = "adiel_agenda";
const BASE = `https://playground.4geeks.com/contact/agendas/${AGENDA}`;

export const AddContact = () => {
  const { store } = useGlobalReducer();
  const { id } = useParams();      
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  useEffect(() => {
    if (id) {
      const contacto = store.contacts?.find((c) => c.id === Number(id));
      if (contacto) setForm(contacto);
    }
  }, [id, store.contacts]);

  const createContact = async () => {
    const resp = await fetch(`${BASE}/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!resp.ok) throw new Error("Error al crear");
  };

  const updateContact = async () => {
    const resp = await fetch(`${BASE}/contacts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!resp.ok) throw new Error("Error al actualizar");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) await updateContact();
      else await createContact();
      navigate("/"); 
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Añade un nuevo contacto</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre Completo</label>
          <input name="name" value={form.name} onChange={handleChange} className="form-control" placeholder="Nombre y Apellidos" />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="form-control" placeholder="Introduce tu email" />
        </div>
        <div className="mb-3">
          <label className="form-label">Número de Teléfono</label>
          <input name="phone" value={form.phone} onChange={handleChange} className="form-control" placeholder="Introduce tu número" />
        </div>
        <div className="mb-3">
          <label className="form-label">Dirección Postal</label>
          <input name="address" value={form.address} onChange={handleChange} className="form-control" placeholder="Introduce tu dirección" />
        </div>
        <button type="submit" className="btn btn-primary w-100">Guardar</button>
        <Link to="/">o vuelve a contactos</Link>
      </form>
    </div>
  );
};