import { useRef } from "react";

export default function DateSelector({
  value,
  onChange,
  label = "Select Date",
}) {
  const dateInputRef = useRef(null);

  const openDatePicker = () => {
    if (dateInputRef.current) {
      // Opens native date picker in supported browsers
      dateInputRef.current.showPicker?.();
      dateInputRef.current.focus();
      dateInputRef.current.click();
    }
  };

  return (
    <div className="inline-block">
      {/* Hidden but functional date input */}
      <input
        ref={dateInputRef}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute opacity-0 pointer-events-none"
      />

      {/* Visible button */}
      <button
        type="button"
        onClick={openDatePicker}
        className="px-4 py-2 border rounded-lg bg-white hover:bg-gray-100 shadow-sm min-w-45 text-left"
      >
        {value || label}
      </button>
    </div>
  );
}