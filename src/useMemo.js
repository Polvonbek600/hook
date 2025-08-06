import { useState, useMemo } from "react";

function KvadratHisob() {
  const [number, setNumber] = useState(0);

  const square = useMemo(() => {
    console.log("Hisoblanmoqda...");
    return number * number;
  }, [number]);

  return (
    <div>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(+e.target.value)}
      />
      <p>Kvadrati: {square}</p>
    </div>
  );
}

export default KvadratHisob;
