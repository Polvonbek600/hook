import { useRef } from "react";

function FocusInput() {
  const inputRef = useRef();

  const fokusQil = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Ismingizni yozing" />
      <button onClick={fokusQil}>Fokus</button>
    </div>
  );
}

export default FocusInput;
