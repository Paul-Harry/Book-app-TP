import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Form, Button, Card, Row, Col } from 'react-bootstrap';
import { addBook } from '../redux/actions/bookActions';
import { v4 as uuidv4 } from 'uuid';


const BookForm = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (title.trim() && author.trim()) {
      const newBook = {
        id: uuidv4(),
        title: title.trim(),
        author: author.trim(),
        dateAdded: new Date().toISOString(),
      };
      
      dispatch(addBook(newBook));
      
      // Réinitialiser le formulaire
      setTitle('');
      setAuthor('');
    }
  };

  return (
    <Card className="mb-4">
      <Card.Header>
        <h5 className="mb-0">Ajouter un livre à votre bibliothèque</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Titre du livre</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Entrez le titre du livre"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Auteur</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Entrez l'auteur du livre"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          <div className="d-flex gap-2">
            <Button variant="primary" type="submit">
              Ajouter un livre
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default BookForm;