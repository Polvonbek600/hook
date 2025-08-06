import { useState, useCallback } from "react";

function Counter2() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => setCount((c) => c + 1), []);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={increment}>➕ Qo‘shish</button>
    </div>
  );
}

export default Counter2;
