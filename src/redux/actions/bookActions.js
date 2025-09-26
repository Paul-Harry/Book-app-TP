import {
    ADD_BOOK,
    REMOVE_BOOK,
    CLEAR_BOOKS,
    FETCH_BOOKS_REQUEST,
    FETCH_BOOKS_SUCCESS,
    FETCH_BOOKS_FAILURE,
  } from "./types";
  
  import { saveToLocalStorage, loadFromLocalStorage } from "../../utils/localStorage";
  import { searchBooks as searchBooksAPI } from '../../services/googleBooksAPI';
  import { v4 as uuidv4 } from "uuid";
  
  // --- Actions synchrones --- //
  export const addBook = (book) => {
    const newBook = { ...book, id: uuidv4() };
  
    return (dispatch, getState) => {
      dispatch({ type: ADD_BOOK, payload: newBook });
      saveToLocalStorage("books", getState().books);
    };
  };
  
  export const removeBook = (id) => {
    return (dispatch, getState) => {
      dispatch({ type: REMOVE_BOOK, payload: id });
      saveToLocalStorage("books", getState().books);
    };
  };
  
  export const clearBooks = () => {
    return (dispatch, getState) => {
      dispatch({ type: CLEAR_BOOKS });
      saveToLocalStorage("books", getState().books);
    };
  };
  
  // --- Action pour charger depuis localStorage au démarrage --- //
  export const loadBooks = () => {
    return (dispatch) => {
      const storedBooks = loadFromLocalStorage("books") || [];
      storedBooks.forEach((book) => {
        dispatch({ type: ADD_BOOK, payload: book });
      });
    };
  };
  
  // --- Actions asynchrones (Google Books API) --- //
  export const fetchBooks = (query) => {
    return async (dispatch) => {
      dispatch({ type: FETCH_BOOKS_REQUEST });
  
      try {
        const results = await searchBooksAPI(query);
        dispatch({ type: FETCH_BOOKS_SUCCESS, payload: results });
      } catch (error) {
        dispatch({ type: FETCH_BOOKS_FAILURE, payload: error.message });
      }
    };
  };
  