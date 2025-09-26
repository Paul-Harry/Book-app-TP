import {
  ADD_BOOK,
  REMOVE_BOOK,
  CLEAR_BOOKS,
  FETCH_BOOKS_REQUEST,
  FETCH_BOOKS_SUCCESS,
  FETCH_BOOKS_FAILURE,
} from "../actions/types";

const initialState = {
  books: [],          // livres favoris
  searchResults: [],  // résultats de recherche Google Books
  loading: false,     // état du chargement lors d'une recherche
  error: null,        // erreurs éventuelles
};

const bookReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_BOOK:
      return {
        ...state,
        books: [...state.books, action.payload],
      };

    case REMOVE_BOOK:
      return {
        ...state,
        books: state.books.filter((book) => book.id !== action.payload),
      };

    case CLEAR_BOOKS:
      return {
        ...state,
        books: [],
      };

    case FETCH_BOOKS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case FETCH_BOOKS_SUCCESS:
      return {
        ...state,
        loading: false,
        searchResults: action.payload,
      };

    case FETCH_BOOKS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

export default bookReducer;
