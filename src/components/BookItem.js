import React from 'react';
import { useDispatch } from 'react-redux';
import { ListGroup, Button, Badge } from 'react-bootstrap';
import { removeBook } from '../redux/actions/bookActions';

const BookItem = ({ book }) => {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(removeBook(book.id));
  };

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center">
      <div>
        <h6 className="mb-1">{book.title}</h6>
        <small className="text-muted">par {book.author}</small>
        {book.dateAdded && (
          <Badge bg="info" className="ms-2">
            {new Date(book.dateAdded).toLocaleDateString('fr-FR')}
          </Badge>
        )}
      </div>
      <Button 
        variant="outline-danger" 
        size="sm" 
        onClick={handleRemove}
      >
        Supprimer
      </Button>
    </ListGroup.Item>
  );
};

export default BookItem;