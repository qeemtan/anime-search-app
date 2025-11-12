import React from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Search for anime..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="anime-search-input"
      />
    </div>
  )
}

export default SearchBar