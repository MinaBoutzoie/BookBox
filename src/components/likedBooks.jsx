
import { useBooks } from "../features/Store";
import BookCard from "./BookCard";

function LikedBooks() {
  const { state } = useBooks();

  const books = state.books.filter(book => book.liked);

  if (books.length === 0) {
    return (
      <p className="alert alert-info">
        Aucun livre dans les favoris.
      </p>
    );
  }

  return books.map(book => (
    <BookCard key={book.id} book={book} />
  ));
}

export default LikedBooks;
