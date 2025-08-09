import React, { useState } from 'react';
import Counter from './components/Counter';
import ListView from './components/ListView';
import './App.css';

const App = () => {
  const [counter, setCounter] = useState(0);
  const [numbers, setNumbers] = useState([]);
  const [sortOrder, setSortOrder] = useState('asc');

  const addNumber = (number) => {
    if (!numbers.includes(number)) { 
      const newNumbers = [...numbers, number];
      const sortedNumbers = sortOrder === 'asc' 
        ? newNumbers.sort((a, b) => a - b)
        : newNumbers.sort((a, b) => b - a);
      setNumbers(sortedNumbers);
    }
  };

  const toggleSort = () => {
    const newSortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    setSortOrder(newSortOrder);
    
    const sortedNumbers = newSortOrder === 'asc'
      ? [...numbers].sort((a, b) => a - b)
      : [...numbers].sort((a, b) => b - a);
    
    setNumbers(sortedNumbers);
  };

  const resetList = () => {
    setNumbers([]);
  };

  return (
    <div className="app">
      <h1 id="d">Counter & List App</h1>
      
      <Counter 
        counter={counter}
        setCounter={setCounter}
        onAdd={addNumber}
      />
      
      <ListView 
        numbers={numbers}
        sortOrder={sortOrder}
        onSort={toggleSort}
        onReset={resetList}
      />
    </div>
  );
};

export default App;