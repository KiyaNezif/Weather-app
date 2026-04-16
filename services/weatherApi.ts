import axios from "axios";
// Api key for OpenWeatherMap API
const API_KEY = "57e8df246ce3fa2e76db8f73653f1b46";

export const getCurrentWeather = async (city: string) => {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
  );
  return response.data;
};