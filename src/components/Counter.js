import React from 'react';

const Counter=({counter,setCounter,onAdd})=>{
    const increment=()=>{
        setCounter(counter+1);
    };

    const decrement=()=>{
        if(counter>0){
        setCounter(counter-1);}
    };

    const handleAdd=()=>{
        if(counter>0){
            onAdd(counter);
            setCounter(0);
        }
    };

    return(
        <div className="counter-container">
            <h2>Counter</h2>
            <div className='counter-disp'>
            <div className="counter-buttons">
                <button onClick={decrement}>-</button>
             </div>
            <div className="counter-display">{counter}</div>
            <div className="counter-buttons">
                <button onClick={increment}>+</button>
             </div>
             </div>
             <button
                onClick={handleAdd}
                disabled={counter<=0}
                className="add-button" >
                Add to List
             </button>
        </div>
    );
};
export default Counter;