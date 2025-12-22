import { getKeyValue, TOKEN_DICTIONARY } from "./storage.service.js";
import axios from "axios";

const getIcon = (icon) => {
  switch (icon.slice(0, -1)) {
    case "01":
      return "☀️";
    case "02":
      return "🌤️";
    case "03":
      return "☁️";
    case "04":
      return "☁️";
    case "09":
      return "🌧️";
    case "10":
      return "🌦️";
    case "11":
      return "🌩️";
    case "13":
      return "❄️";
    case "50":
      return "🌫️";
    default:
      return "☀️";
  }
};

const getToken = async () => {
  return process.env.TOKEN ?? (await getKeyValue(TOKEN_DICTIONARY.token));
};

const getCoordinates = async (city) => {
  const token = await getToken();
  if (!token) {
    throw new Error("Токен не найден. Задайте токен через -t [API_KEY]");
  }

  const { data } = await axios.get(
    "https://api.openweathermap.org/geo/1.0/direct",
    {
      params: {
        q: city,
        limit: 1,
        appid: token,
      },
    }
  );

  if (!data.length) throw new Error("Город не найден");
  return data[0];
  // const url = new URL("https://api.openweathermap.org/geo/1.0/direct");
  // url.searchParams.append("q", city);
  // url.searchParams.append("limit", 1);
  // url.searchParams.append("appid", token);

  // https.get(url, (response) => {
  //   let res = "";
  //   response.on("data", (chunk) => {
  //     res += chunk;
  //   });

  //   response.on("end", () => {
  //     console.log(res);
  //   });

  //   response.on("error", (e) => {
  //     throw new Error(e.message);
  //   });
  // });
};

const getWeather = async (city) => {
  const token = await getToken();
  const lang = (await getKeyValue(TOKEN_DICTIONARY.lang)) || "en";
  if (!token) {
    throw new Error("Токен не найден. Задайте токен через -t [API_KEY]");
  }

  const { lat, lon } = await getCoordinates(city);

  const { data } = await axios.get(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: {
        q: city,
        appid: token,
        lang: lang,
        units: "metric",
        lat,
        lon,
      },
    }
  );

  return data;

  // const url = new URL("https://api.openweathermap.org/data/2.5/weather");
  // url.searchParams.append("lat", "44.34");
  // url.searchParams.append("lon", "10.99");
  // url.searchParams.append("lang", "ru");
  // url.searchParams.append("units", "metric");
  // url.searchParams.append("appid", token);

  // https.get(url, (response) => {
  //   let res = "";
  //   response.on("data", (chunk) => {
  //     res += chunk;
  //   });

  //   response.on("end", () => {
  //     console.log(res);
  //   });

  //   response.on("error", (e) => {
  //     throw new Error(e.message);
  //   });
  // });
};

export { getWeather, getIcon };
