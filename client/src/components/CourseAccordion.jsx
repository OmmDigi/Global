"use client";
import { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";

// Only the open/close state lives here. The content is passed in as
// `children` from a server component and is always rendered into the HTML
// (collapsed sections are hidden with CSS, not removed), so search engines
// can read every section.
export default function CourseAccordion({ title, defaultOpen = false, children }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden shadow-md mb-6">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full text-left bg-blue-800 text-white px-4 py-3 font-bold text-lg flex cursor-pointer"
      >
        <span className="pr-4 pt-1">{isOpen ? <FaMinus /> : <FaPlus />}</span>
        {title}
      </button>
      <div className={isOpen ? "" : "hidden"}>{children}</div>
    </div>
  );
}
