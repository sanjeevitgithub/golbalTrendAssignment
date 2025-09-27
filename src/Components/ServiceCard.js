
import React from "react";

const ServiceCard = ({ title, summary, description, isExpanded, onToggle }) => {
  const MAX_LENGTH = 120; // Number of characters to show initially

  // Determine text to display
  const displayText = isExpanded
    ? description
    : description.length > MAX_LENGTH
      ? `${description.slice(0, MAX_LENGTH)}...`
      : description;

  return (
    <div className="service-card shadow-sm p-4 mb-4 h-100">
      <h5 className="fw-bold mb-2">{title}</h5>
      <p className="mb-2">{summary}</p>
      <p>{displayText}</p>

      {description.length > MAX_LENGTH && (
        <a 
          href="#!" 
          onClick={onToggle} 
          className="text-primary d-inline-block mt-2"
        >
          {isExpanded ? "Show Less" : "Read More"}
        </a>
      )}
    </div>
  );
};

export default ServiceCard;
