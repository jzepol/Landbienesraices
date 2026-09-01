"use client";

import { Search } from "lucide-react";

interface SearchBarProps {
  name?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  name = "q",
  defaultValue,
  value,
  onChange,
  placeholder = "Buscar por título o descripción...",
}: SearchBarProps) {
  return (
    <div className="relative flex-1 min-w-[220px]">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-black/40 pointer-events-none" />
      <input
        type="search"
        name={name}
        defaultValue={onChange ? undefined : defaultValue}
        value={onChange ? value : undefined}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-warm-black/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-mustard/50"
        aria-label="Buscar"
      />
    </div>
  );
}
