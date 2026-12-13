import axios from "axios";

const api = axios.create({
  baseURL: "https://api.restcountries.com/countries/v5",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_REST_COUNTRIES_TOKEN}`,
  },
});

export const getCountryData = async (query = "a", limit = 100) => {
  const response = await api.get("", {
    params: {
      q: query,
      limit,
    },
  });
  return response.data;
};
