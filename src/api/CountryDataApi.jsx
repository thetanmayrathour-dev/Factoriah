import axios from "axios";

const api = axios.create({
  baseURL: "https://api.restcountries.com/countries/v5",
  headers: {
    Authorization: "Bearer rc_live_22f08ee8e6b0440399112d44433019ff",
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
