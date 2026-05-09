import { useState, useEffect, useRef } from "react";
import { getSuggestions } from "../services/api";
import { useDebounce } from "../hooks/useDebounce";

export default function SearchBar({ searchMode, setSearchMode, onSearch, onReset }) {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const debouncedInput = useDebounce(input, 300);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (debouncedInput.length < 2) {
      setSuggestions([]);
      return;
    }
    setLoadingSuggestions(true);
    getSuggestions(debouncedInput)
      .then((d) => setSuggestions(d.data || []))
      .catch(() => setSuggestions([]))
      .finally(() => setLoadingSuggestions(false));
  }, [debouncedInput]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setShowSuggestions(false);
    onSearch(input.trim());
  };

  const handleSuggestionClick = (s) => {
    const val = searchMode === "pincode" ? s.pincode : s.area;
    setInput(val);
    setShowSuggestions(false);
    onSearch(val);
  };

  const handleModeChange = (mode) => {
    setSearchMode(mode);
    setInput("");
    setSuggestions([]);
    onReset();
    inputRef.current?.focus();
  };

  return (
    <div className="search-container" ref={wrapperRef}>
      <div className="mode-toggle">
        <button
          className={`mode-btn ${searchMode === "pincode" ? "active" : ""}`}
          onClick={() => handleModeChange("pincode")}
        >
          By Pincode
        </button>
        <button
          className={`mode-btn ${searchMode === "area" ? "active" : ""}`}
          onClick={() => handleModeChange("area")}
        >
          By Area
        </button>
      </div>

      <form onSubmit={handleSubmit} className="search-form">
        <div className="input-wrapper">
          <span className="search-icon">
            {searchMode === "pincode" ? "📮" : "📍"}
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder={searchMode === "pincode" ? "Enter 6-digit pincode  e.g. 560034" : "Enter area name  e.g. Indiranagar"}
            className="search-input"
            maxLength={searchMode === "pincode" ? 6 : 60}
            pattern={searchMode === "pincode" ? "\\d*" : undefined}
            inputMode={searchMode === "pincode" ? "numeric" : "text"}
            autoComplete="off"
          />
          {input && (
            <button
              type="button"
              className="clear-btn"
              onClick={() => { setInput(""); onReset(); setSuggestions([]); }}
            >
              ×
            </button>
          )}
        </div>
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.map((s, i) => (
            <li key={i} className="suggestion-item" onClick={() => handleSuggestionClick(s)}>
              <span className="suggestion-pin">{s.pincode}</span>
              <span className="suggestion-area">{s.area}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
