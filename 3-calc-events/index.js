const EventEmitter = require("events");

const myEmitter = new EventEmitter();

let firstNum = Number(process.argv[2]);
let secondNum = Number(process.argv[3]);
let operation = process.argv[4];

const operations = {
  add: (a, b) => a + b,
  multiply: (a, b) => a * b,
};

for (const name in operations) {
  myEmitter.on(name, (firstNum, secondNum) => {
    console.log(operations[name](firstNum, secondNum));
  });
}

myEmitter.emit(operation, firstNum, secondNum);
