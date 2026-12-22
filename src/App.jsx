
import { useState } from "react";
import Navbar from "./components/Navbar";
import Books from "./components/Books";
import LikedBooks from "./components/LikedBooks";
import InReadingList from "./components/inReadingList";

function App() {
  const [section, setSection] = useState("Tous");

  return (
    <div>
      <Navbar
        section={section}
        setSection={setSection}
      />

      <main className="container">
        <h2 className="mb-4">Ma bibliothèque BookBox</h2>

        {section === "Tous" && <Books />}

        {section === "Favoris" && <LikedBooks />}

        {section === "Lecture" && <InReadingList />}
      </main>
    </div>
  );
}

export default App;
