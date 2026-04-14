import { useState, useRef, useEffect } from "react";

export default function Dropdown({
  label = "Select",
  options = [],
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(label);
  const dropdownRef = useRef(null);

  // close when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    setSelected(option.label);
    setIsOpen(false);
    onSelect(option); // send data to parent
  };

  return (
    <div ref={dropdownRef} className="relative inline-block w-48">
      
      {/* Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-green-800 text-white border px-4 py-2 rounded-lg shadow text-left flex justify-between items-center"
      >
        {selected}
        <span>▼</span>
      </button>

      {/* Menu */}
      {isOpen && (
        <div className="absolute z-10 w-full bg-white border rounded-lg shadow mt-1">
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => handleSelect(option)}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {option.label}
            </div>
          ))}
        </div>
      )}

    </div>
  );
}