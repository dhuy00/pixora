"use client";

import { useRef, useState, type FormEvent } from "react";
import { Search } from "lucide-react";

type SearchBarProps = {
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  onClear?: () => void;
};

export default function SearchBar({
  value,
  defaultValue = "",
  placeholder = "Search sprites, artists, #tags...",
  ariaLabel = "Search sprites, artists, or tags",
  className = "",
  onChange,
  onSearch,
  onClear,
}: SearchBarProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = value !== undefined;
  const query = isControlled ? value : internalValue;

  const updateQuery = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch?.(query);
  };

  const handleClear = () => {
    updateQuery("");
    onClear?.();
    inputRef.current?.focus();
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`flex h-9 w-[180px] min-[576px]:w-[320px] max-w-full items-center gap-2 rounded-full border border-hairline bg-surface pl-[13px] pr-3 transition-colors duration-150 focus-within:border-ink ${className}`.trim()}
    >
      <Search
        size={15}
        strokeWidth={2.2}
        aria-hidden="true"
        className="shrink-0 text-ink-muted"
      />
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => updateQuery(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full min-w-0 border-none bg-transparent text-sm text-ink outline-none placeholder:text-ink-subtle [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
      />
      {query.length > 0 && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full px-1.5 py-0.5 text-xs leading-none text-ink-muted transition-colors hover:text-ink"
        >
          ✕
        </button>
      )}
    </form>
  );
}
