import { combineReducers } from "redux";
import bookReducer from "./bookReducer";

const rootReducer = combineReducers({
  books: bookReducer, // clé "books" pour correspondre aux useSelector
});

export default rootReducer;
