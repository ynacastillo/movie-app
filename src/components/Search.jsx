import React, { useRef } from "react";
import PropTypes from "prop-types";
import "./Search.css";

function Search({ searchInput, search, value, placeholder = "Search for a Movie..." }) {
  // If the parent doesn't provide a controlled value, use a ref to read the input on submit.
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    // If the parent's search handler expects the keyboard event (old behavior),
    // call it with the event. Otherwise many handlers will expect the input value.
    // We'll call it with the original event so this doesn't break existing code.
    if (typeof search === "function") search(e);
  };

  const handleKeyDown = (e) => {
    // Trigger search handler when Enter is pressed
    if (e.key === "Enter" && typeof search === "function") {
      search(e);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search" aria-label="Movie search form">
      <input
        ref={inputRef}
        type="text"
        name="movie-search"
        className="search"
        placeholder={placeholder}
        onChange={searchInput}
        onKeyDown={handleKeyDown}
        value={value}
        aria-label="Search movies"
        autoComplete="off"
        maxLength={200}
      />
      <button type="submit" className="search-btn" aria-label="Search">
        Search
      </button>
    </form>
  );
}

Search.propTypes = {
  // onChange handler for the input; receives the change event
  searchInput: PropTypes.func,
  // handler to run on Enter or form submit; receives the event (keeps compatibility)
  search: PropTypes.func,
  // optional controlled value
  value: PropTypes.string,
  // optional placeholder
  placeholder: PropTypes.string,
};

Search.defaultProps = {
  searchInput: undefined,
  search: undefined,
  value: undefined,
  placeholder: "Search for a Movie...",
};

export default Search;

