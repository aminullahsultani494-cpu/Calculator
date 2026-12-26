
function add(a, b) {
return a + b;
}

function subtract(a, b) {
return a - b;
}

function multiply(a, b) {
return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Are you Albert or Eineistein";
    }
return a / b;
}

function operate(operator, a, b){
 if (operator === "+"){
    result = add(a, b);
 } else if (operator === "-") {
    result = subtract(a, b);
 } else if (operator === "*") {
    result = multiply(a, b);
 } else if (operator === "/") {
    result = divide(a, b);
 } else {
    result = null;
 }

 if (typeof result === 'string') {
        return result;
    }
   
    return parseFloat(result.toFixed(5));

 
}

const display = document.getElementById('display');
const numberButtons = document.querySelectorAll('.number');

let firstNumber = null;
let currentOperator = null;
let waitingForSecondNumber = false;
let justCalculated = false;

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        const clickedNumber = button.textContent;

      if (waitingForSecondNumber) {
         display.textContent = clickedNumber;
         justCalculated = false;
         waitingForSecondNumber = false;
      } else if (display.textContent === "0") {
         display.textContent = clickedNumber;
      } else {
         display.textContent = display.textContent + clickedNumber;
      }
  }); 
});

const decimalButton = document.getElementById('decimal');
decimalButton.addEventListener('click', () => {
        if (justCalculated) {
        display.textContent = "0.";
        justCalculated = false;
        waitingForSecondNumber = false;
        return;
    }
    
    if (waitingForSecondNumber) {
        display.textContent = "0.";
        waitingForSecondNumber = false;
        return;
    }
    
    if (display.textContent.includes('.')) {
        return;
    }
    
    display.textContent = display.textContent + '.';
});

const operator = document.querySelectorAll(".operator");
operator.forEach(button => {
button.addEventListener("click", () => {

   const operator = button.dataset.operator;
   if (firstNumber !== null && display.textContent !== "0"){
      const secondNumber = parseFloat(display.textContent);
      const result = operate(currentOperator, firstNumber, secondNumber);
      display.textContent = result;
      firstNumber = result; 
   } else if (firstNumber !== null && waitingForSecondNumber) {
   } else {
      firstNumber = parseFloat(display.textContent);

   }
    currentOperator = operator;
    waitingForSecondNumber = true;
    display.textContent = "0";
   }
)})


const equalButton = document.getElementById("equals");
equalButton.addEventListener("click", () => {

   const secondNumber = parseFloat(display.textContent);
   const result = operate(currentOperator, firstNumber, secondNumber);
   display.textContent = result;
   firstNumber = null;
   currentOperator = null;
   waitingForSecondNumber = false;
    justCalculated = true; 
});

const clear = document.getElementById("clear");
clear.addEventListener("click", () => {
    display.textContent = "0";
    firstNumber = null;
    currentOperator = null;
    waitingForSecondNumber = false;
    justCalculated = true; 
})


document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        button.style.setProperty('--mouse-x', `${x}px`);
        button.style.setProperty('--mouse-y', `${y}px`);
    });
});
