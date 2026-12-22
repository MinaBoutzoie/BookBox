
import { useBooks } from "../features/Store";

function BookCard({ book }) {
  const { dispatch } = useBooks();

  return (
    <div className="card mb-3 shadow-sm">
      <div className="row g-0">
        <div className="col-md-3">
          <img
            src={book.cover}
            className="img-fluid rounded-start book-cover"
            alt={book.title}
          />
        </div>

        <div className="col-md-9">
          <div className="card-body">
            <h5 className="card-title">{book.title}</h5>

            <p className="card-text">
              Auteur : {book.author}
            </p>

            <p className="card-text">
              Année : {book.year}
            </p>

            <p className="card-text">
              Genre : {book.genre}
            </p>

            <button
              className="btn btn-outline-danger me-2 mb-2"
              onClick={() =>
                dispatch({
                  type: "TOGGLE_LIKE",
                  payload: book.id
                })
              }
            >
              {book.liked ? "♥ Favori" : "♡ Ajouter aux favoris"}
            </button>

            {book.inReadingList ? (
              <button
                className="btn btn-warning me-2 mb-2"
                onClick={() =>
                  dispatch({
                    type: "REMOVE_FROM_READING_LIST",
                    payload: book.id
                  })
                }
              >
                Retirer de ma liste
              </button>
            ) : (
              <button
                className="btn btn-success me-2 mb-2"
                onClick={() =>
                  dispatch({
                    type: "ADD_TO_READING_LIST",
                    payload: book.id
                  })
                }
              >
                Ajouter à ma liste
              </button>
            )}

            <button
              className="btn btn-danger mb-2"
              onClick={() =>
                dispatch({
                  type: "REMOVE_BOOK",
                  payload: book.id
                })
              }
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
