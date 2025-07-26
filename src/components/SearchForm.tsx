import React from 'react';
import './SearchForm.css';

interface SearchFormProps {
  searchType: 'name' | 'number';
  onSearchTypeChange: (type: 'name' | 'number') => void;
  onSearch: (value: string) => void;
  value: string;
  onChange: (value: string) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({
  searchType,
  onSearchTypeChange,
  onSearch,
  value,
  onChange,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);

    // Auto-search for number if it's a valid number
    if (searchType === 'number' && newValue && !isNaN(parseInt(newValue))) {
      onSearch(newValue);
    }
  };

  return (
    <div className="search-form">
      <form onSubmit={handleSubmit}>
        <div className="search-controls">
          <div className="search-type-selector">
            <label>
              <input
                type="radio"
                name="searchType"
                value="name"
                checked={searchType === 'name'}
                onChange={() => onSearchTypeChange('name')}
              />
              Search by Name
            </label>
            <label>
              <input
                type="radio"
                name="searchType"
                value="number"
                checked={searchType === 'number'}
                onChange={() => onSearchTypeChange('number')}
              />
              Search by Number
            </label>
          </div>

          <div className="search-input-group">
            <input
              type={searchType === 'number' ? 'number' : 'text'}
              value={value}
              onChange={handleInputChange}
              placeholder={
                searchType === 'name'
                  ? 'Enter Pokémon name...'
                  : 'Enter Pokémon number...'
              }
              className="search-input"
            />
            {searchType === 'name' && (
              <button type="submit" className="search-button">
                Search
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
