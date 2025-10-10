const [hours, minutes, seconds] = process.argv.slice(2);

const msParameters = {
  hours: 3600000,
  minutes: 60000,
  seconds: 1000,
};

const timerSeconds =
  houres && minutes && seconds
    ? Number(houres.split("h")[0]) * msParameters.hours +
      Number(minutes.split("m")[0]) * msParameters.minutes +
      Number(seconds.split("s")[0]) * msParameters.seconds
    : Number(process.argv[2].split("s")[0]) * msParameters.seconds;

setTimeout(() => {
  console.log("Время вышло");
}, timerSeconds);
