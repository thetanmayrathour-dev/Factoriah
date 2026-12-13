import axios from "axios";

// Requests go through our own /api/countries endpoint (a Netlify Function),
// which adds the REST Countries token on the server.
const api = axios.create({
  baseURL: "/api/countries",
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
