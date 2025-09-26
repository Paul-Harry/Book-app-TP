import { createStore, applyMiddleware, compose } from "redux";
import thunk from "redux-thunk";
import rootReducer from "./reducers";
import { loadState, saveState } from "../utils/localStorage";

// Hydrate le state depuis localStorage
const persistedState = loadState();

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

const store = createStore(
  rootReducer,
  persistedState,
  composeEnhancers(applyMiddleware(thunk))
);

// Sauvegarde automatiquement à chaque modification
store.subscribe(() => {
  saveState({
    books: store.getState().books,
  });
});

export default store;
