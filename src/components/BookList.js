import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Card, ListGroup, Button, Alert } from 'react-bootstrap';
import FlipMove from 'react-flip-move';
import BookItem from './BookItem';
import { clearBooks } from '../redux/actions/bookActions';

const BookList = () => {
  const books = useSelector(state => state.books.books);
  const dispatch = useDispatch();

  const handleClearAll = () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer tous les livres ?')) {
      dispatch(clearBooks());
    }
  };

  if (books.length === 0) {
    return (
      <Card>
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Ma Bibliothèque</h5>
        </Card.Header>
        <Card.Body>
          <Alert variant="info" className="text-center">
            Aucun livre dans votre bibliothèque. Commencez par en ajouter un !
          </Alert>
        </Card.Body>
      </Card>
    );
  }

  return (
    <Card>
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Ma Bibliothèque ({books.length} livre{books.length > 1 ? 's' : ''})</h5>
        <Button 
          variant="outline-danger" 
          size="sm" 
          onClick={handleClearAll}
        >
          Effacer tous les livres
        </Button>
      </Card.Header>
      <Card.Body className="p-0">
        <ListGroup variant="flush">
          <FlipMove 
            duration={300}
            easing="ease-out"
            typeName="div"
          >
            {books.map((book) => (
              <div key={book.id}>
                <BookItem book={book} />
              </div>
            ))}
          </FlipMove>
        </ListGroup>
      </Card.Body>
    </Card>
  );
};

export default BookList;