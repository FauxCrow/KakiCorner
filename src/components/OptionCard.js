import React from 'react';

export default function OptionCard({
    title = "",
    isSelected = false,
    className = "min-h-[80px]",
    ...props
}) {

    return (
        <button
            className={`w-full p-4 ${className} rounded-2xl shadow-md flex items-center justify-center text-center text-base hover:scale-105 transition ${isSelected ? 'bg-zinc-300 ring-2 ring-zinc-500' : 'bg-zinc-100'}`}
            {...props}
        >
            {title}
        </button>
    );
}
