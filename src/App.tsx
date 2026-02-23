import { useState } from "react";
import SearchScreen from "./screens/searchScreen";
import BookDetailScreen from "./screens/bookDetail";
import { BookSearchItem } from "./api/booksApi";

export default function App() {
  const [selectedBook, setSelectedBook] = useState<BookSearchItem | null>(null);

  if (selectedBook) {
    return (
      <BookDetailScreen
        book={selectedBook}
        onBack={() => setSelectedBook(null)}
      />
    );
  }

  return <SearchScreen onSelectBook={setSelectedBook} />;
}
