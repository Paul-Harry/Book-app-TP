import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import SearchBooks from '../components/SearchBooks';
import SearchResults from '../components/SearchResults';

const Search = () => {
  return (
    <Container fluid>
      <Row>
        <Col lg={8}>
          <div className="mb-4">
            <h2>Rechercher des livres</h2>
            <p className="text-muted">
              Recherchez des livres via l'API Google Books et ajoutez-les à votre bibliothèque
            </p>
          </div>
          
          <SearchBooks />
          <SearchResults />
        </Col>
        
        <Col lg={4}>
          <div className="sticky-top" style={{ top: '20px' }}>
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Local Storage</h5>
              </div>
              <div className="card-body">
                <pre 
                  className="bg-light p-3 rounded" 
                  style={{ 
                    fontSize: '0.8rem', 
                    maxHeight: '400px', 
                    overflowY: 'auto',
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {JSON.stringify(
                    JSON.parse(localStorage.getItem('BooksData') || '[]'), 
                    null, 
                    2
                  )}
                </pre>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Search;