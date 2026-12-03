import { useState } from "react";
import Display from "./components/display";
import Keypad from "./components/keypad";
import { computeResult } from "./utils/calculator";
import "./App.css";

function App() {
  const [value, setValue] = useState("0");
  const [history, setHistory] = useState("");
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [startNewNumber, setStartNewNumber] = useState(false);
  const [justCalculated, setJustCalculated] = useState(false);

  function handleButtonClick(label) {
    if (label === "C") {
      setValue("0");
      setHistory("");
      setStoredValue(null);
      setOperator(null);
      setStartNewNumber(false);
      setJustCalculated(false);
      return;
    }

    if (label === "DEL") {
      if (startNewNumber && operator !== null) {
        setOperator(null);
        setStoredValue(null);
        setHistory("");
        setStartNewNumber(false);
      } else {
        setValue(value.length > 1 ? value.slice(0, -1) : "0");
      }
      return;
    }

    if (label === ".") {
      if (startNewNumber || justCalculated) {
        setValue("0.");
        setStartNewNumber(false);
        setJustCalculated(false);
      } else if (!value.includes(".")) {
        setValue(value + ".");
      }
      return;
    }

    if ("0123456789".includes(label)) {
      if (startNewNumber || justCalculated) {
        setValue(label);
        setStartNewNumber(false);
        setJustCalculated(false);
      } else if (value === "0") {
        setValue(label);
      } else {
        setValue(value + label);
      }
      return;
    }

    if (["+", "-", "*", "/"].includes(label)) {
      if (operator !== null && !startNewNumber) {
        const result = computeResult(storedValue, value, operator);

        if (typeof result === "string") {
          setValue(result);
          return;
        }

        setValue(String(result));
        setStoredValue(result);
      } else {
        setStoredValue(Number(value));
      }

      setOperator(label);
      setHistory(`${operator !== null && !startNewNumber ? value : value} ${label}`);
      setStartNewNumber(true);
      setJustCalculated(false);
      return;
    }

    if (label === "=" && storedValue !== null && operator !== null && !startNewNumber) {
      const result = computeResult(storedValue, value, operator);

      setHistory(`${storedValue} ${operator} ${value} =`);
      setValue(String(result));
      setStoredValue(null);
      setOperator(null);
      setStartNewNumber(true);
      setJustCalculated(true);
    }
  }

  return (
    <div className="calculator">
      <h1>React Calculator</h1>

      <Display value={value} history={history} />

      <Keypad onButtonClick={handleButtonClick} />
    </div>
  );
}

export default App;