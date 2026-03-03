import { useState, useEffect } from 'react';
import useDebounce from '../hooks/useDebounce';

export default function SearchComponent ({searchValue}) {

  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  // Set delay time according to your needs
  const debouncedSearchTerm = useDebounce(searchTerm, 300); 

  useEffect(() => {
    if (!debouncedSearchTerm) {
        setSearchResults([]);
        searchValue('');
        return;
    }
    console.log("Search triggered with term:", debouncedSearchTerm);
    searchValue(debouncedSearchTerm);
  }, [debouncedSearchTerm, searchValue]);

  const handleInputChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Search for a fruit here!"
        value={searchTerm}
        onChange={handleInputChange}
        className="bg-gray-700 border-2px border-white"
      />
      <ul>
        {searchResults.map((result, index) => (
          <li key={index}>{result}</li>
        ))}
      </ul>
    </div>
  );
}