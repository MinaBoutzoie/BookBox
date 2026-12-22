
const initialState = {
  books: [
    {
      id: 1,
      title: "L'Alchimiste",
      author: "Paulo Coelho",
      year: 1988,
      genre: "Roman",
      cover: "/images/covers/alchimiste.jpg",
      liked: false,
      inReadingList: false
    },
    {
      id: 2,
      title: "Le Petit Prince",
      author: "Antoine de Saint-Exupery",
      year: 1943,
      genre: "Conte",
      cover: "/images/covers/prince.jpg",
      liked: true,
      inReadingList: false
    },
    {
      id: 3,
      title: "1984",
      author: "George Orwell",
      year: 1949,
      genre: "Science-fiction",
      cover: "/images/covers/1984.jpg",
      liked: false,
      inReadingList: true
    }
  ],
  filterGenre: "Tous"
};

function BookReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_LIKE":
      return {
        ...state,
        books: state.books.map(book =>
          book.id === action.payload
            ? { ...book, liked: !book.liked }
            : book
        )
      };

    case "ADD_TO_READING_LIST":
      return {
        ...state,
        books: state.books.map(book =>
          book.id === action.payload
            ? { ...book, inReadingList: true }
            : book
        )
      };

    case "REMOVE_FROM_READING_LIST":
      return {
        ...state,
        books: state.books.map(book =>
          book.id === action.payload
            ? { ...book, inReadingList: false }
            : book
        )
      };

    case "REMOVE_BOOK":
      return {
        ...state,
        books: state.books.filter(
          book => book.id !== action.payload
        )
      };

    case "FILTER":
      return {
        ...state,
        filterGenre: action.payload
      };

    default:
      return state;
  }
}

export { initialState, BookReducer };
