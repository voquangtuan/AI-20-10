
import React from 'react';

interface TextAreaInputProps {
    label: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
    placeholder?: string;
}

export const TextAreaInput: React.FC<TextAreaInputProps> = ({ label, value, onChange, placeholder }) => {
    return (
        <div>
            <label htmlFor={label} className="block text-sm font-medium text-text/80 mb-2">
                {label}
            </label>
            <textarea
                id={label}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                rows={4}
                className="block w-full bg-cardBg border-2 border-accent/50 rounded-xl shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent text-text"
            />
        </div>
    );
};
