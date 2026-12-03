export function computeResult(numStr1, numStr2, op) {
  const num1 = Number(numStr1);
  const num2 = Number(numStr2);

  if (op === "+") {
    return num1 + num2;
  }

  if (op === "-") {
    return num1 - num2;
  }

  if (op === "*") {
    return num1 * num2;
  }

  if (op === "/") {
    if (num2 === 0) {
      return "Cannot divide by 0";
    }

    return num1 / num2;
  }
}