const timers = process.argv[2];

if (!timers) {
  console.error("Ошибка!. Укажите время, например: 1h 5m 10s");
  process.exit(1);
}

const hours = timers.match(/(\d+)h/) ? timers.match(/(\d+)h/)[1] : 0;
const minutes = timers.match(/(\d+)m/) ? timers.match(/(\d+)m/)[1] : 0;
const seconds = timers.match(/(\d+)s/)[1];

const msParameters = {
  hours: 3600000,
  minutes: 60000,
  seconds: 1000,
};

const timerSeconds =
  Number(hours.split("h")[0]) * msParameters.hours +
  Number(minutes.split("m")[0]) * msParameters.minutes +
  Number(seconds.split("s")[0]) * msParameters.seconds;

console.log(timerSeconds);

setTimeout(() => {
  console.log("Время вышло");
}, timerSeconds);
