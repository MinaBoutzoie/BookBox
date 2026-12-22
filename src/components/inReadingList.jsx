
import { useBooks } from "../features/Store";
import BookCard from "./BookCard";

function InReadingList() {
  const { state } = useBooks();

  const books = state.books.filter(
    book => book.inReadingList
  );

  if (books.length === 0) {
    return (
      <p className="alert alert-info">
        Votre liste de lecture est vide.
      </p>
    );
  }

  return books.map(book => (
    <BookCard key={book.id} book={book} />
  ));
}

export default InReadingList;
