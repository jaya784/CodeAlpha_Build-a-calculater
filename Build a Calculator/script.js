const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let operator = "";
let firstOperand = null;

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("clear")) {
      currentInput = "";
      firstOperand = null;
      operator = "";
      display.value = "";
    } 
    else if (button.classList.contains("operator")) {
      if (currentInput !== "") {
        firstOperand = parseFloat(currentInput);
        operator = value;
        currentInput = "";
      }
    } 
    else if (button.classList.contains("equal")) {
      if (firstOperand !== null && operator && currentInput !== "") {
        const secondOperand = parseFloat(currentInput);
        let result;

        switch (operator) {
          case "+": result = firstOperand + secondOperand; break;
          case "-": result = firstOperand - secondOperand; break;
          case "*": result = firstOperand * secondOperand; break;
          case "/": result = secondOperand !== 0 ? firstOperand / secondOperand : "Error"; break;
        }

        display.value = result;
        currentInput = result.toString();
        firstOperand = null;
        operator = "";
      }
    } 
    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

// ✅ Bonus: Keyboard support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || e.key === ".") {
    currentInput += e.key;
    display.value = currentInput;
  } else if (["+", "-", "*", "/"].includes(e.key)) {
    firstOperand = parseFloat(currentInput);
    operator = e.key;
    currentInput = "";
  } else if (e.key === "Enter") {
    if (firstOperand !== null && operator && currentInput !== "") {
      const secondOperand = parseFloat(currentInput);
      let result;

      switch (operator) {
        case "+": result = firstOperand + secondOperand; break;
        case "-": result = firstOperand - secondOperand; break;
        case "*": result = firstOperand * secondOperand; break;
        case "/": result = secondOperand !== 0 ? firstOperand / secondOperand : "Error"; break;
      }

      display.value = result;
      currentInput = result.toString();
      firstOperand = null;
      operator = "";
    }
  } else if (e.key === "Escape") {
    currentInput = "";
    firstOperand = null;
    operator = "";
    display.value = "";
  }
});