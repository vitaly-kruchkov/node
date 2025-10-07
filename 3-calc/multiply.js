module.exports = function multipleNumbers(number_1, number_2) {
  if (!isNaN(number_1) && !isNaN(number_2)) {
    return Number(number_1) * Number(number_2);
  } else {
    return new Error("Введите пожалуйста число");
  }
};
