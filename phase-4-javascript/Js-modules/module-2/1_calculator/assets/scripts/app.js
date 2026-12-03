const defualtResult = 0;
let currentResult =  defualtResult;

let logentries = [];

function description(operator , resultBeforeCalc, calcNumber){
    const calcDes = `Result = ${resultBeforeCalc} ${operator} ${calcNumber}`;
    outputResult(currentResult, calcDes);
}

function getUserInputNumber(){
    return parseInt(userInput.value);
    
}

function add(){
    const urInput = getUserInputNumber();
    const initialResult = currentResult;
    currentResult = currentResult + urInput;
    description('+', initialResult, urInput);

    const logEntry={
        operation: 'ADD',
        prevResult: initialResult,
        number: urInput,
        result: currentResult
    };

    logentries.push(logEntry);
    console.log(logentries);
}

function subtract() {
  const urInput = getUserInputNumber();
  const initialResult = currentResult;
  currentResult = currentResult - urInput;
  description("-", initialResult, urInput);
}

function multiply() {
  const urInput = getUserInputNumber();
  const initialResult = currentResult;
  currentResult = currentResult * urInput;
  description("*", initialResult, urInput);
}

function division() {
  const urInput = getUserInputNumber();
  const initialResult = currentResult;
  currentResult = currentResult / urInput;
  description("/", initialResult, urInput);
}

addBtn.addEventListener('click', add);
subtractBtn.addEventListener('click', subtract);
multiplyBtn.addEventListener('click', multiply);
divideBtn.addEventListener('click', division);