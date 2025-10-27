#!/usr/bin/env node
import { getArgs } from "./helpers/args.js";
import { getWeather, getIcon } from "./services/api.service.js";
import {
  printHelp,
  printSuccess,
  printError,
  printWeather,
} from "./services/log.service.js";
import {
  getKeyValue,
  saveKeyValue,
  TOKEN_DICTIONARY,
} from "./services/storage.service.js";

const saveLang = async (lang) => {
  try {
    await saveKeyValue(TOKEN_DICTIONARY.lang, lang);
    printSuccess(lang === "en" ? "Language changed" : "Язык изменен");
  } catch (e) {
    printError(e.message);
  }
};

const saveToken = async (token) => {
  const lang = (await getKeyValue(TOKEN_DICTIONARY.lang)) || "en";
  if (!token.length) {
    printError(lang === "en" ? "Token not transferred" : "Токен не передан");
    return;
  }
  try {
    await saveKeyValue(TOKEN_DICTIONARY.token, token);
    printSuccess(lang === "en" ? "Token saved" : "Токен сохранен");
  } catch (e) {
    printError(e.message);
  }
};

const saveCity = async (city) => {
  const lang = (await getKeyValue(TOKEN_DICTIONARY.lang)) || "en";
  if (!city.length) {
    printError(lang === "en" ? "City not transferred" : "Не передан город");
    return;
  }
  // const weather = await getWeather(city);
  // if (weather.cod !== 200) {
  //   printError("Введите корректный город");
  //   return;
  // }
  try {
    await saveKeyValue(TOKEN_DICTIONARY.city, city);
    printSuccess(lang === "en" ? "City saved" : "Город сохранен");
  } catch (e) {
    printError(e.message);
  }
};

const getForcast = async () => {
  const lang = (await getKeyValue(TOKEN_DICTIONARY.lang)) || "en";
  try {
    const city = process.env.CITY ?? (await getKeyValue(TOKEN_DICTIONARY.city));
    if (city.includes(",")) {
      const cities = city.split(",");
      for (let req of cities) {
        const weather = await getWeather(req);
        printWeather(weather, getIcon(weather.weather[0].icon), lang);
      }
    } else {
      const weather = await getWeather(city);
      printWeather(weather, getIcon(weather.weather[0].icon), lang);
    }
  } catch (e) {
    if (e?.response?.status == 404) {
      printError(
        lang === "en"
          ? "The city is incorrectly specified"
          : "Неверно указан город"
      );
    } else if (e?.response?.status == 401) {
      printError(
        lang === "en"
          ? "The city is incorrectly specified"
          : "Неверно указан токен"
      );
    } else {
      printError(e.message);
    }
  }
};

const initCLI = () => {
  const args = getArgs(process.argv);
  if (args.h) {
    return printHelp();
  }
  if (args.s) {
    return saveCity(args.s);
  }
  if (args.t) {
    return saveToken(args.t);
  }
  if (args.l) {
    return saveLang(args.l);
  }

  return getForcast();
};

initCLI();
