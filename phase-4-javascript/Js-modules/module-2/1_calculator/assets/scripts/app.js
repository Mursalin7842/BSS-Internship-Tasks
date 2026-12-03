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

function addingToLog(operationDone, prevResult, number, newResult){
      const logEntry = {
        operation: operationDone,
        prevResult: prevResult,
        number: number,
        result: newResult,
      };

      logentries.push(logEntry);
      console.log(logentries);

}

function add(){
    const urInput = getUserInputNumber();
    const initialResult = currentResult;
    currentResult = currentResult + urInput;
    description('+', initialResult, urInput);
    addingToLog('ADD', initialResult, urInput, currentResult);
}

function subtract() {
  const urInput = getUserInputNumber();
  const initialResult = currentResult;
  currentResult = currentResult - urInput;
  description("-", initialResult, urInput);

  addingToLog("SUBTRACT", initialResult, urInput, currentResult);
}

function multiply() {
  const urInput = getUserInputNumber();
  const initialResult = currentResult;
  currentResult = currentResult * urInput;
  description("*", initialResult, urInput);

  addingToLog("MULTIPLY", initialResult, urInput, currentResult);
}

function division() {
  const urInput = getUserInputNumber();
  const initialResult = currentResult;
  currentResult = currentResult / urInput;
  description("/", initialResult, urInput);

  addingToLog("DIVIDE", initialResult, urInput, currentResult);
}

addBtn.addEventListener('click', add);
subtractBtn.addEventListener('click', subtract);
multiplyBtn.addEventListener('click', multiply);
divideBtn.addEventListener('click', division);