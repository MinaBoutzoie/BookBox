
function Navbar({ section, setSection }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        <a className="navbar-brand" href="#">
          BookBox
        </a>

        <div className="navbar-nav">
          <button
            className={`nav-link btn ${section === "Tous" ? "active" : ""}`}
            onClick={() => setSection("Tous")}
          >
            Tous les livres
          </button>

          <button
            className={`nav-link btn ${section === "Favoris" ? "active" : ""}`}
            onClick={() => setSection("Favoris")}
          >
            Favoris
          </button>

          <button
            className={`nav-link btn ${section === "Lecture" ? "active" : ""}`}
            onClick={() => setSection("Lecture")}
          >
            Ma liste de lecture
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
