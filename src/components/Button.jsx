import "./button.css";
function Button(props) {
  return (
    <button
      className={props.extraClass}
      onClick={props.onClick}
    >
      {props.label}
    </button>
  );
}

export default Button;