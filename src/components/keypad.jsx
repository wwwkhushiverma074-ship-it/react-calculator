import "./keypad.css";
import Button from "./Button";

function Keypad(props) {
  const buttons = [
    "C", "DEL", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", "."
  ];

  return (
    <div className="keypad">
      {buttons.map((label) => (
        <Button
          key={label}
          label={label}
          extraClass={label === "=" ? "equal" : ""}
          onClick={() => props.onButtonClick(label)}
        />
      ))}
    </div>
  );
}

export default Keypad;