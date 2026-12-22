
import { useBooks } from "../features/Store";
import BookCard from "./BookCard";

function Books() {
  const { state, dispatch } = useBooks();

  const books = state.books.filter(book =>
    state.filterGenre === "Tous" ||
    book.genre === state.filterGenre
  );

  return (
    <div>
      <div className="mb-3">
        <label className="form-label">
          Filtrer par genre
        </label>

        <select
          className="form-select"
          value={state.filterGenre}
          onChange={e =>
            dispatch({
              type: "FILTER",
              payload: e.target.value
            })
          }
        >
          <option value="Tous">Tous les genres</option>
          <option value="Roman">Roman</option>
          <option value="Conte">Conte</option>
          <option value="Science-fiction">Science-fiction</option>
        </select>
      </div>

      {books.length === 0 ? (
        <p className="alert alert-info">
          Aucun livre trouvé.
        </p>
      ) : (
        books.map(book => (
          <BookCard key={book.id} book={book} />
        ))
      )}
    </div>
  );
}

export default Books;
