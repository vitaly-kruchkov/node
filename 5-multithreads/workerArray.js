const { parentPort, workerData } = require("worker_threads");
const { countArray } = require("./array.js");

parentPort.postMessage(countArray(workerData));
