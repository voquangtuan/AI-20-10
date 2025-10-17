
import React from 'react';
import { SelectOption } from '../types';

interface SelectInputProps {
    label: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
    options: SelectOption[];
    disabled?: boolean;
}

export const SelectInput: React.FC<SelectInputProps> = ({ label, value, onChange, options, disabled = false }) => {
    return (
        <div>
            <label htmlFor={label} className="block text-sm font-medium text-text/80 mb-2">
                {label}
            </label>
            <select
                id={label}
                value={value}
                onChange={onChange}
                disabled={disabled}
                className="block w-full bg-cardBg border-2 border-accent/50 rounded-xl shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-text disabled:bg-gray-700/50 disabled:cursor-not-allowed"
            >
                {options.map(option => (
                    <option key={option.value} value={option.value} className="bg-background text-text">
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};
