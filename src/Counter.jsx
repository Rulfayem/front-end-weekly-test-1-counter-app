import { useState } from 'react';

function Counter() {
  const [counting, setCounting] = useState(0);

  //add counter button logic
  function addIncrement() {
    setCounting(counting + 1);
  }

  //minus counter button logic
  function minusIncrement() {
    setCounting(counting - 1);
  }

  //reset counter logic
  function resetIncrement() {
    setCounting(0);
  }

  return (
    <div>
      <h1>Counter App</h1>

      <p>Count: {counting}</p>

      <button onClick={addIncrement}>+</button>
      <button onClick={minusIncrement}>-</button>
      <button onClick={resetIncrement}>Reset</button>
    </div>
  );
}

export default Counter;
