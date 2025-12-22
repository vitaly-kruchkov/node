#!/usr/bin/env node
import express from "express";
import { getWeather, getIcon } from "./services/api.service.js";
import {
  getKeyValue,
  saveKeyValue,
  TOKEN_DICTIONARY,
} from "./services/storage.service.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const getLang = async () => (await getKeyValue(TOKEN_DICTIONARY.lang)) || "en";

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/lang", async (req, res) => {
  const { lang } = req.body || {};
  if (!lang || !["ru", "en"].includes(lang)) {
    return res.status(400).json({ error: "lang must be 'ru' or 'en'" });
  }

  await saveKeyValue(TOKEN_DICTIONARY.lang, lang);
  res.json({ message: lang === "en" ? "Language changed" : "Язык изменен" });
});

app.post("/token", async (req, res) => {
  const lang = await getLang();
  const { token } = req.body || {};

  if (!token) {
    return res
      .status(400)
      .json({ error: lang === "en" ? "Token not passed" : "Токен не передан" });
  }

  await saveKeyValue(TOKEN_DICTIONARY.token, token);
  res.json({ message: lang === "en" ? "Token saved" : "Токен сохранен" });
});

app.post("/city", async (req, res) => {
  const lang = await getLang();
  const { city } = req.body || {};

  if (!city) {
    return res
      .status(400)
      .json({ error: lang === "en" ? "City not passed" : "Город не передан" });
  }

  await saveKeyValue(TOKEN_DICTIONARY.city, city);
  res.json({ message: lang === "en" ? "City saved" : "Город сохранен" });
});

app.get("/weather", async (req, res) => {
  const lang = await getLang();
  const city =
    req.query.city ||
    process.env.CITY ||
    (await getKeyValue(TOKEN_DICTIONARY.city));

  if (!city) {
    return res.status(400).json({
      error:
        lang === "en"
          ? "Specify city in query or save it first"
          : "Укажите город в запросе или сохраните его заранее",
    });
  }

  const getError = (status) => {
    if (status === 404) {
      return lang === "en"
        ? "The city is incorrectly specified"
        : "Неверно указан город";
    }
    if (status === 401) {
      return lang === "en" ? "Token is incorrect" : "Неверно указан токен";
    }
    return lang === "en" ? "Unexpected error" : "Непредвиденная ошибка";
  };

  try {
    if (city.includes(",")) {
      const responses = [];
      const cities = city.split(",");

      for (const currentCity of cities) {
        const weather = await getWeather(currentCity.trim());
        responses.push({
          city: weather.name,
          icon: getIcon(weather.weather[0].icon),
          weather,
        });
      }

      return res.json(responses);
    }

    const weather = await getWeather(city);
    return res.json({
      city: weather.name,
      icon: getIcon(weather.weather[0].icon),
      weather,
    });
  } catch (e) {
    const status = e?.response?.status || 500;
    const message = e?.response?.status ? getError(status) : e.message;
    return res.status(status).json({ error: message });
  }
});

app.listen(port, () => {
  console.log(`Weather API запущен на http://localhost:${port}`);
});
