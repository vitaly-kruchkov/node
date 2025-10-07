let firstNum = process.argv[2];
let secondNum = process.argv[3];
let operation = process.argv[4];

const operations = {
  add: require("./add.js"),
  multiply: require("./multiply.js"),
};

if (!operations[operation]) {
  console.log("Пожалуйста, введите операцию");
  process.exit(1);
} else {
  console.log(operations[operation](firstNum, secondNum));
}
