import { useState, useRef, useEffect } from 'react';

const Dropdown = ({ options, value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const selected = options.find((opt) => opt.value === value);
  const toggleDropdown = () => setIsOpen((prev) => !prev);
  const closeDropdown = () => setIsOpen(false);
  const handleOptionSelect = (selectedValue) => {
    onChange(selectedValue);
    closeDropdown();
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={toggleDropdown}
        className="w-full bg-deep-navy/50 border border-white/10 rounded-xl px-4 py-3 text-white text-sm flex justify-between items-center"
      >
        <span className={selected ? 'text-white' : 'text-gray-500'}>
          {selected ? selected.label : placeholder}
        </span>
        <span className="material-symbols-outlined">expand_more</span>
      </button>
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-deep-navy border border-white/10 rounded-xl overflow-hidden">
          {options.map((opt) => (
            <div
              key={opt.value}
              onClick={() => handleOptionSelect(opt.value)}
              className="px-4 py-2 hover:bg-accent-teal/10 hover:text-accent-teal cursor-pointer text-sm"
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;