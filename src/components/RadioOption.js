import React from 'react';

export default function RadioOption({
    name = "",
    isChecked = false,
    onChange,
    children
}) {

    return (
        <label className={`w-full p-4 rounded-2xl shadow-sm flex items-center gap-x-4 cursor-pointer transition ${isChecked ? 'bg-zinc-300 ring-2 ring-zinc-500' : 'bg-zinc-100'}`}>
            <input
                type="radio"
                name={name}
                checked={isChecked}
                onChange={onChange}
                className="w-6 h-6 flex-shrink-0 accent-zinc-500 cursor-pointer"
            />

            <div className="flex-1 flex flex-col text-left">
                {children}
            </div>
        </label>
    );
}
