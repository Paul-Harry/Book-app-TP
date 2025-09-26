import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import BookForm from '../components/BookForm';
import BookList from '../components/BookList';

const Home = () => {
  return (
    <Container fluid>
      <Row>
        <Col lg={8}>
          <div className="mb-4">
            <h2>Accueil</h2>
            <p className="text-muted">Gérez votre collection de livres préférés</p>
          </div>
          
          <BookForm />
          <BookList />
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

export default Home;