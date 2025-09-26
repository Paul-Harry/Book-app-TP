export const loadState = () => {
    try {
      const serializedState = localStorage.getItem("booksState");
      return serializedState ? JSON.parse(serializedState) : undefined;
    } catch (e) {
      console.error("Erreur lors du chargement du localStorage", e);
      return undefined;
    }
  };
  
  export const saveState = (state) => {
    try {
      const serializedState = JSON.stringify(state);
      localStorage.setItem("booksState", serializedState);
    } catch (e) {
      console.error("Erreur lors de la sauvegarde dans le localStorage", e);
    }
  };

export const loadFromLocalStorage = loadState;
export const saveToLocalStorage = saveState;

  