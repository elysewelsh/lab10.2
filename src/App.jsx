import { useState } from 'react'
import SearchComponent from './components/Search'
import usePagination from './hooks/usePagination'
import './App.css'

export const FRUITS = [
  "Apple", "Apricot", "Avocado", "Banana", "Blackberry", "Blueberry", "Boysenberry", "Breadfruit", "Cantaloupe", "Carambola",
  "Cherimoya", "Cherry", "Citron", "Coconut", "Cranberry", "Custard Apple", "Date", "Dragonfruit", "Durian", "Elderberry",
  "Feijoa", "Fig", "Goji Berry", "Gooseberry", "Grape", "Grapefruit", "Guava", "Honeydew", "Huckleberry", "Jackfruit",
  "Jambul", "Jujube", "Kiwi", "Kumquat", "Lemon", "Lime", "Longan", "Loquat", "Lychee", "Mandarin",
  "Mango", "Mangosteen", "Marionberry", "Melon", "Mulberry", "Nectarine", "Nance", "Olive", "Orange", "Papaya",
  "Passionfruit", "Peach", "Pear", "Persimmon", "Pineapple", "Pineberry", "Plantain", "Plum", "Pomegranate", "Pomelo",
  "Prickly Pear", "Prune", "Pulasan", "Quince", "Rambutan", "Raspberry", "Red Currant", "Rose Apple", "Salak", "Sapodilla",
  "Satsuma", "Soursop", "Star Fruit", "Strawberry", "Sugar Apple", "Tamarillo", "Tamarind", "Tangelo", "Tangerine", "Ugli Fruit",
  "Vanilla Bean", "Watermelon", "White Currant", "White Sapote", "Wolfberry", "Yangmei", "Yuzu", "Açaí Berry", "Ackee", "Bilberry",
  "Black Currant", "Blood Orange", "Buddha's Hand", "Canistel", "Cashew Apple", "Cloudberry", "Damson Plum", "Gala Apple", "Honeycrisp Apple", "Jostaberry"
];

function App() {
  const [output, setOutput] = useState('search')

  const searchedFruits = FRUITS.filter(fruit => fruit.toLowerCase().includes(output.toLowerCase()));

  const { currentData, next, prev, currentPage, maxPage } = usePagination (searchedFruits, 10)


  return (
    <>
        <SearchComponent searchValue={setOutput}/>
        {output ? 
            <>
                <p> You searched for "{output}". Great job. </p>
                <p className="my-5">Your results:</p>
                <ul>
                    {currentData().map(fruit => (
                        <li key={fruit}>{fruit}</li>
                    ))}
                </ul> 
                {(searchedFruits.length > 0) ?
                    <div className="flex flex-row my-5 gap-3">
                        <button 
                        onClick={prev}
                        disabled={currentPage === 1}>
                        Previous
                        </button>
                        <p> Page {currentPage} of {maxPage}</p>
                        <button
                        onClick={next}
                        disabled={currentPage === maxPage}>
                        Next
                        </button>
                    </div>
                    :<></>
                }
            </>
            : 
            <></>
        }
    </>
  )
}

export default App

//https://youtu.be/MHm-2YmWEek    --dave gray debounce and search