import SearchBar from "./components/SearchBar";
import ResultCard from "./components/ResultCard";
import { Loader, ErrorBanner, EmptyState } from "./components/UI";
import { useSearch } from "./hooks/useSearch";
import "./styles/index.css";

export default function App() {
  const { results, loading, error, searchMode, setSearchMode, search, reset } = useSearch();

  return (
    <div className="app">
      {/* Background decoration */}
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />

      <main className="main">
        {/* Header */}
        <header className="header">
          <div className="header-tag">Karnataka · India</div>
          <h1 className="header-title">
            <span className="title-accent">Bangalore</span>
            <br />
            Pincode Explorer
          </h1>
          <p className="header-sub">
            Instantly find areas, localities & postal details across Bengaluru
          </p>
        </header>

        {/* Search */}
        <section className="search-section">
          <SearchBar
            searchMode={searchMode}
            setSearchMode={setSearchMode}
            onSearch={search}
            onReset={reset}
          />
        </section>

        {/* Results */}
        <section className="results-section">
          {loading && <Loader />}
          {error && !loading && <ErrorBanner message={error} />}
          {!loading && !error && results && <ResultCard result={results} />}
          {!loading && !error && !results && <EmptyState />}
        </section>
      </main>

      <footer className="footer">
        <p>Bangalore Pincode Explorer · Built with MERN Stack · Data: India Post</p>
      </footer>
    </div>
  );
}
