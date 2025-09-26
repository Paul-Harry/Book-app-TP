import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Button, Card, InputGroup, Spinner } from 'react-bootstrap';
import { fetchBooks } from '../redux/actions/bookActions';

const SearchBooks = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.books);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (searchTerm.trim()) {
      dispatch(fetchBooks(searchTerm.trim()));
    }
  };

  return (
    <Card className="mb-4">
      <Card.Header>
        <h5 className="mb-0">Rechercher des livres</h5>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Rechercher un livre (titre, auteur, sujet...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              disabled={loading}
            />
            <Button 
              variant="primary" 
              type="submit" 
              disabled={loading || !searchTerm.trim()}
            >
              {loading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    className="me-2"
                  />
                  Recherche...
                </>
              ) : (
                'Rechercher'
              )}
            </Button>
          </InputGroup>
        </Form>
        
        {error && (
          <div className="alert alert-danger mt-3">
            Erreur lors de la recherche: {error}
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default SearchBooks;
