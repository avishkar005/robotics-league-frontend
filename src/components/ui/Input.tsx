import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input = ({ label, id, className = "", ...props }: InputProps) => {
  const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5 text-left">
      <label htmlFor={inputId} className="text-xs text-gray-400 font-body">
        {label}
      </label>
      <input
        id={inputId}
        className={`bg-base-secondary border border-soft rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-accent-red focus:ring-1 focus:ring-accent-red/50 transition-colors ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;
