import chalk from "chalk";
import dedent from "dedent-js";
import { getKeyValue } from "./storage.service.js";

const printError = (error) => {
  console.log(chalk.bgRed("Error") + " " + error);
};

const printSuccess = (message) => {
  console.log(chalk.bgGreen("Success") + " " + message);
};

const printHelp = async () => {
  const lang = (await getKeyValue(TOKEN_DICTIONARY.lang)) || "en";
  lang === "ru"
    ? console.log(
        dedent(`
    ${chalk.bgCyan(" Help ")}
    Без параметров - вывод погоды
    -s [CITY] для установки города
    -h для вывода помощи
    -t [API_KEY] для сохранения токена
    -l [ru/en] выбор языка (ru - язык по-умолчанию)
    `)
      )
    : console.log(
        dedent(`
    ${chalk.bgCyan(" Help ")}
    Without parameters - display weather
    -s [CITY] to set the city
    -h to display help
    -t [API_KEY] to save the token
    -l [ru/en] to select the language (ru is the default language)
    `)
      );
};

const printWeather = (res, icon, lang) => {
  lang === "ru"
    ? console.log(
        dedent(`
    ${chalk.bgYellowBright(" Weather ")} Погода в городе ${res.name}
    ${icon}  ${res.weather[0].description}
    Температура ${res.main.temp} градусов (ощущается как ${
          res.main.feels_like
        } градусов)
    Влажность ${res.main.humidity} %
    Скорость ветра ${res.wind.speed} м/с
    `)
      )
    : console.log(
        dedent(`
    ${chalk.bgYellowBright(" Weather ")} City weather ${res.name}
    ${icon} ${res.weather[0].description}
    Temperature ${res.main.temp} degrees (feels like ${
          res.main.feels_like
        } degrees)
    Humidity ${res.main.humidity} %
    Wind speed ${res.wind.speed} m/s
    `)
      );
};

export { printError, printSuccess, printHelp, printWeather };
