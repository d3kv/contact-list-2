import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { ContactCard } from "../components/ContactCard";

const AGENDA = "adiel_agenda";
const BASE = `https://playground.4geeks.com/contact/agendas/${AGENDA}`;

export const Contact = () => {
  const { store, dispatch } = useGlobalReducer();

  const getContacts = async () => {
    try {
      const resp = await fetch(`${BASE}/contacts`);
      if (!resp.ok) throw new Error("Error al leer contactos");
      const data = await resp.json();
      dispatch({ type: "set_contacts", payload: data.contacts });
    } catch (error) {
      console.error(error);
    }
  };

  const deleteContact = async (id) => {
    try {
      const resp = await fetch(`${BASE}/contacts/${id}`, { method: "DELETE" });
      if (!resp.ok) throw new Error("Error al eliminar");
      getContacts(); 
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getContacts();
  }, []);

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-end mb-3">
        <Link to="/add" className="btn btn-success">Añadir contacto</Link>
      </div>
      {store.contacts?.map((c) => (
        <ContactCard key={c.id} contact={c} onDelete={deleteContact} />
      ))}
    </div>
  );
};