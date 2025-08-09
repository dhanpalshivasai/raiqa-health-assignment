import React from 'react';

const ListView=({numbers,sortOrder,onSort,onReset})=>{
    return(
        <div className="list-container">
        <div className="list-header">
            <h2>Numbers List</h2>
            <div>
        <button className="list-reset" onClick={onReset} disabled={numbers.length===0}>
            Reset
        </button>
        <button className="list-sort" onClick={onSort}>
            Sort{sortOrder === 'asc'?' ↑ ':' ↓'}
        </button>
        </div>
         </div>

        {numbers.length === 0 ?(
            <div className='empty-message'>
                No numbers
            </div>
        ):(
            <div className='numbers-list'>
                {numbers.map((number,index)=>(
                    <div key={index} className='number-item'>
                        {number}
                    </div>
                ))}
            </div>
        )}
        <div className='list-count'>
           Total Numbers: {numbers.length}
           {numbers.length > 1 && (
            <div className="summary">
            <div>Largest: {Math.max(...numbers)}</div>
            <div>Smallest: {Math.min(...numbers)}</div>
            </div>
)}
        </div>
        </div>
    );
};

export default ListView