import { useNavigate } from "react-router-dom";

export const ContactCard = ({ contact, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="card mb-3">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5 className="card-title mb-1">{contact.name}</h5>
          <p className="mb-0"><i className="fas fa-map-marker-alt"></i> {contact.address}</p>
          <p className="mb-0"><i className="fas fa-phone"></i> {contact.phone}</p>
          <p className="mb-0"><i className="fas fa-envelope"></i> {contact.email}</p>
        </div>
        <div>
          <button className="btn btn-light me-2" onClick={() => navigate("/add/" + contact.id)}>
            <i className="fas fa-pencil-alt"></i>
          </button>
          <button className="btn btn-light" onClick={() => onDelete(contact.id)}>
            <i className="fas fa-trash-alt"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
