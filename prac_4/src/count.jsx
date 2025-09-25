import { useState, useEffect } from 'react';

export default function Count() {
  const [count, setCount] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');

  useEffect(() => {
    console.log(`Current count: ${count}`);
  }, [count]);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);
  const incrementFive = () => setCount(prev => prev + 5);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'Arial'
    }}>
      <h1>Count: {count}</h1>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={reset} style={{ margin: '5px' }}>Reset</button>
        <button onClick={increment} style={{ margin: '5px' }}>Increment</button>
        <button onClick={decrement} style={{ margin: '5px' }}>Decrement</button>
        <button onClick={incrementFive} style={{ margin: '5px' }}>Increment 5</button>
      </div>

      <h2 style={{ fontWeight: 'bold' }}>Welcome to CHARUSAT!!!</h2>

      <div style={{ marginTop: '20px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label>First Name:</label>
          <input
            type="text"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            style={{ marginLeft: '10px' }}
          />
        </div>
        <div>
          <label>Last Name:</label>
          <input
            type="text"
            value={surname}
            onChange={e => setSurname(e.target.value)}
            style={{ marginLeft: '14px' }}
          />
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <p>First Name: {firstName}</p>
        <p>Last Name: {surname}</p>
      </div>
    </div>
  );
}
