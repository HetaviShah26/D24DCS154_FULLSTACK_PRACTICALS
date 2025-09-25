import React, { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState('');

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput('');
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  const calculate = () => {
    try {
      const result = eval(input);
      setInput(result.toString());
    } catch {
      setInput('Error');
    }
  };

  const buttons = [
    '/', '*', '+', '-', 'DEL',
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    '0', '.', '='
  ];

  return (
    <div className="calculator">
      <div className="display">
        <div className="input">{input}</div>
      </div>
      <div className="buttons">
        {buttons.map((btn, i) =>
          btn === 'DEL' ? (
            <button key={i} onClick={handleDelete} className="del">{btn}</button>
          ) : btn === '=' ? (
            <button key={i} onClick={calculate} className="equal">{btn}</button>
          ) : (
            <button key={i} onClick={() => handleClick(btn)}>{btn}</button>
          )
        )}
      </div>
    </div>
  );
}

export default App;
