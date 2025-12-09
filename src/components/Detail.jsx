import React, { useEffect, useCallback } from "react";
import PropTypes from "prop-types";

function Detail({ selected, closeDetail }) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") closeDetail();
    },
    [closeDetail]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // If nothing is selected, render nothing (no crash).
  if (!selected) return null;

  const {
    Title = "No title",
    Year = "Unknown year",
    imdbRating = "N/A",
    Poster,
    Plot = "No description available.",
  } = selected;

  const onBackdropClick = (e) => {
    // Close only if the click was on the backdrop (not inside content)
    if (e.target.dataset.role === "backdrop") closeDetail();
  };

  const hasPoster = Poster && Poster !== "N/A";

  return (
    <section
      className="detail"
      role="dialog"
      aria-modal="true"
      aria-label={`${Title} details`}
      onClick={onBackdropClick}
      data-role="backdrop"
      tabIndex={-1}
    >
      <div className="content" role="document" onClick={(e) => e.stopPropagation()}>
        <header className="detail-header">
          <h2>{Title}</h2>
          <span className="detail-year">{Year}</span>
        </header>

        <p className="rating">Rating: {imdbRating}</p>

        <div className="about">
          {hasPoster ? (
            <img src={Poster} alt={`${Title} poster`} />
          ) : (
            <div className="poster-placeholder" aria-hidden="true">
              No image available
            </div>
          )}

          <p>{Plot}</p>
        </div>

        <button className="close" type="button" onClick={closeDetail} aria-label="Close details">
          Close
        </button>
      </div>
    </section>
  );
}

Detail.propTypes = {
  selected: PropTypes.object, // you can shape this more strictly if you know the exact fields
  closeDetail: PropTypes.func.isRequired,
};

export default Detail;

