import "./display.css";
function Display(props) {
  return (
    <div className="display">
      <div className="history">{props.history}</div>
      <div className="main-display">{props.value}</div>
    </div>
  );
}

export default Display;