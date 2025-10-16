const { performance, PerformanceObserver } = require("perf_hooks");
const { Worker } = require("worker_threads");
const os = require("os");

const perfomanceObserver = new PerformanceObserver((items) => {
  items.getEntries().forEach((item) => {
    console.log(`${item.name} : ${item.duration}`);
  });
});

perfomanceObserver.observe({ entryTypes: ["measure"], buffered: true });

const cpuLength = os.cpus().length;
const newArr = Array.from({ length: 300000 }, (_, k) => k + 1);

const linearApproach = () => {
  performance.mark("start linear");
  let count = 0;
  for (let i = 0; i < newArr.length; i++) {
    if (newArr[i] % 3 === 0) {
      count++;
    }
  }
  performance.mark("end linear");
  performance.measure("linearApproach", "start linear", "end linear");
  return count;
};

const splitArray = () => {
  const size = Math.ceil(newArr.length / cpuLength);
  const res = [];
  for (let i = 0; i < cpuLength; i++) {
    res.push(newArr.slice(i * size, (i + 1) * size));
  }
  return res;
};

const multiApproach = async () => {
  return new Promise((res, rej) => {
    performance.mark("start multiApproach");
    let totalCount = 0;
    let finished = 0;
    splitArray().forEach((item, i) => {
      const worker = new Worker("./workerArray.js", {
        workerData: { array: item },
      });
      worker.on("message", (msg) => {
        totalCount += msg;
        finished++;
        if (finished === cpuLength) {
          performance.mark("end multiApproach");
          performance.measure(
            "multiApproach",
            "start multiApproach",
            "end multiApproach"
          );
          res(totalCount);
          worker.terminate();
        }
        worker.on("error", (err) => {
          rej(err.message);
        });
      });
    });
  });
};

const main = async () => {
  try {
    console.log("Запускаем линейный подход");
    const linearCount = linearApproach();
    console.log(`Найдено (линейно): ${linearCount}`);

    console.log("Запускаем многопоточный подход");
    const multiCount = await multiApproach();
    console.log(`Найдено (многопоточно): ${multiCount}`);
  } catch (e) {
    console.error(e.message);
  }
};

main();
