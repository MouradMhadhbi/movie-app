// src/AddMovie/AddMovie.jsx
// ✅ Importation des hooks et des composants nécessaires
import { useState } from "react";
// ✅ Importation des composants de React Bootstrap
import { Modal, Button, Form } from "react-bootstrap";
// ✅ Importation de la feuille de style spécifique
import "./AddMovie.css";
// ✅ Composant pour ajouter un film via une modal
const AddMovie = ({ addMovie }) => {
  // ✅ État pour gérer l'affichage de la modal
  const [show, setShow] = useState(false);
  // ✅ Fonction pour fermer la modal
  const handleClose = () => setShow(false);
  // ✅ Fonction pour ouvrir la modal
  const handleShow = () => setShow(true);
  // ✅ États pour les champs du formulaire
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [note, setNote] = useState(1);
  const [posterURL, setPosterURL] = useState("");
  console.log(title, description, note, posterURL);
  const handleSubmit = (e) => {
    e.preventDefault();
    addMovie({ id: Date.now(), title, description, note, posterURL });
    setTitle("");
    setDescription("");
    setNote(1);
    setPosterURL("");
    handleClose();
  };
  return (
    <div>
      {/* // ✅ Bouton pour ouvrir la modal */}
      <Button variant="primary" onClick={handleShow}>
        Ajouter un film
      </Button>
      {/* // ✅ Modal pour le formulaire d'ajout de film */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Ajouter un film</Modal.Title>
        </Modal.Header>
        {/* // ✅ Formulaire pour les détails du film */}
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Titre du film :</Form.Label>
              <Form.Control
                type="text"
                placeholder="Inception"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description du film :</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Note :</Form.Label>
              <div
                style={{ fontSize: "32px", color: "gold", cursor: "pointer" }}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    onClick={() => setNote(star)}
                    style={{ marginRight: "10px" }}
                  >
                    {star <= note ? "★" : "☆"}
                  </span>
                ))}
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>URL de l'affiche :</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="https://..." 
                value={posterURL}
                onChange={(e) => setPosterURL(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button
              variant="primary"
              type="submit"
              disabled={!title || !description || !note || !posterURL}
            >
              Save Changes
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default AddMovie;
