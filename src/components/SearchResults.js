import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Card, Button, Row, Col, Collapse, Badge } from 'react-bootstrap';
import { addBook } from '../redux/actions/bookActions';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';

const SearchResults = () => {
  const { searchResults } = useSelector(state => state.books);
  const [expandedBook, setExpandedBook] = useState(null);
  const dispatch = useDispatch();

  const handleToggleExpand = (bookId) => {
    setExpandedBook(expandedBook === bookId ? null : bookId);
  };

  const handleSaveBook = (book) => {
    const bookToSave = {
      id: uuidv4(),
      title: book.volumeInfo.title,
      author: book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Auteur inconnu',
      dateAdded: new Date().toISOString(),
      googleId: book.id,
      description: book.volumeInfo.description,
      thumbnail: book.volumeInfo.imageLinks?.thumbnail,
      publishedDate: book.volumeInfo.publishedDate,
      pageCount: book.volumeInfo.pageCount,
      categories: book.volumeInfo.categories
    };

    dispatch(addBook(bookToSave));
    toast.success(`"${bookToSave.title}" a été ajouté à votre bibliothèque !`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  const truncateDescription = (description, maxLength = 200) => {
    if (!description) return 'Aucune description disponible.';
    return description.length > maxLength 
      ? description.substring(0, maxLength) + '...'
      : description;
  };

  if (!searchResults || searchResults.length === 0) {
    return null;
  }

  return (
    <div>
      <h5 className="mb-3">Résultats de recherche ({searchResults.length} livre{searchResults.length > 1 ? 's' : ''})</h5>
      {searchResults.map((book) => (
        <Card key={book.id} className="mb-3">
          <Card.Body>
            <Row>
              <Col md={2}>
                {book.volumeInfo.imageLinks?.thumbnail && (
                  <img 
                    src={book.volumeInfo.imageLinks.thumbnail} 
                    alt={book.volumeInfo.title}
                    className="img-fluid rounded"
                  />
                )}
              </Col>
              <Col md={10}>
                <h6 className="card-title">{book.volumeInfo.title}</h6>
                <p className="text-muted mb-2">
                  par {book.volumeInfo.authors ? book.volumeInfo.authors.join(', ') : 'Auteur inconnu'}
                </p>
                
                {book.volumeInfo.categories && (
                  <div className="mb-2">
                    {book.volumeInfo.categories.slice(0, 3).map((category, idx) => (
                      <Badge key={idx} bg="secondary" className="me-1">
                        {category}
                      </Badge>
                    ))}
                  </div>
                )}
                
                {book.volumeInfo.publishedDate && (
                  <small className="text-muted d-block mb-2">
                    Publié en {new Date(book.volumeInfo.publishedDate).getFullYear()}
                  </small>
                )}
                
                <p className="card-text">
                  {truncateDescription(book.volumeInfo.description)}
                </p>
                
                <div className="d-flex gap-2">
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    onClick={() => handleToggleExpand(book.id)}
                  >
                    {expandedBook === book.id ? 'Moins d\'infos' : 'Plus d\'informations'}
                  </Button>
                  <Button 
                    variant="success" 
                    size="sm"
                    onClick={() => handleSaveBook(book)}
                  >
                    Enregistrer
                  </Button>
                </div>
                
                <Collapse in={expandedBook === book.id}>
                  <div className="mt-3">
                    <Card>
                      <Card.Body>
                        <Row>
                          <Col md={4}>
                            {book.volumeInfo.imageLinks?.thumbnail && (
                              <img 
                                src={book.volumeInfo.imageLinks.thumbnail} 
                                alt={book.volumeInfo.title}
                                className="img-fluid rounded mb-3"
                              />
                            )}
                            
                            <div className="mb-2">
                              <strong>Pages:</strong> {book.volumeInfo.pageCount || 'Non spécifié'}
                            </div>
                            
                            {book.volumeInfo.publisher && (
                              <div className="mb-2">
                                <strong>Éditeur:</strong> {book.volumeInfo.publisher}
                              </div>
                            )}
                            
                            {book.volumeInfo.language && (
                              <div className="mb-2">
                                <strong>Langue:</strong> {book.volumeInfo.language.toUpperCase()}
                              </div>
                            )}
                          </Col>
                          <Col md={8}>
                            <h6>Description complète</h6>
                            <p style={{ textAlign: 'justify', maxHeight: '300px', overflowY: 'auto' }}>
                              {book.volumeInfo.description || 'Aucune description disponible.'}
                            </p>
                            
                            {book.volumeInfo.categories && book.volumeInfo.categories.length > 0 && (
                              <div>
                                <strong>Catégories:</strong>
                                <div className="mt-1">
                                  {book.volumeInfo.categories.map((category, idx) => (
                                    <Badge key={idx} bg="info" className="me-1 mb-1">
                                      {category}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </Col>
                        </Row>
                      </Card.Body>
                    </Card>
                  </div>
                </Collapse>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default SearchResults;