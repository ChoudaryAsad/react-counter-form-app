import { useEffect, useState } from "react";
import ProgressBar from "./ProgressBar";
import CounterHistory from "./CounterHistory";

function Counter() {
  const [count, setCount] = useState(() => {
    return Number(localStorage.getItem("count")) || 0;
  });

  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([count]);

  const max = 100;
  const min = 0;

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  const updateHistory = (value) => {
    setHistory((prev) => [...prev, value]);
  };

  const increment = () => {
    if (count + step <= max) {
      const newCount = count + step;
      setCount(newCount);
      updateHistory(newCount);
    }
  };

  const decrement = () => {
    if (count - step >= min) {
      const newCount = count - step;
      setCount(newCount);
      updateHistory(newCount);
    }
  };

  const reset = () => {
    setCount(0);
    setHistory([0]);
    localStorage.removeItem("count");
  };

  return (
    <div className="card">

      <h2>Advanced Counter</h2>

      <h1>{count}</h1>

      <div className="step-box">
        <label>Step Size</label>

        <input
          type="number"
          min="1"
          max="10"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
      </div>

      <div className="buttons">

        <button onClick={increment}>
          + Increment
        </button>

        <button onClick={decrement}>
          - Decrement
        </button>

        <button onClick={reset}>
          Reset
        </button>

      </div>

      <ProgressBar count={count} max={max} />

      <CounterHistory history={history} />

    </div>
  );
}

export default Counter;