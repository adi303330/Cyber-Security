import React from 'react';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
  id: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange, id }) => {
  return (
    <div className="flex items-center">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 text-cyber-primary bg-cyber-surface border-cyber-border rounded focus:ring-cyber-primary focus:ring-2 cursor-pointer"
      />
      <label htmlFor={id} className={`ml-3 text-sm font-medium cursor-pointer transition-colors ${checked ? 'text-cyber-text line-through' : 'text-cyber-text-dim hover:text-cyber-text'}`}>
        {label}
      </label>
    </div>
  );
};

export default Checkbox;