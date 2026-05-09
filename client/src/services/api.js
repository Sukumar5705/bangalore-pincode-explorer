import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 8000,
});

export const searchByPincode = async (pincode) => {
  const { data } = await api.get(`/pincode/${pincode}`);
  return data;
};

export const searchByArea = async (name) => {
  const { data } = await api.get(`/area/${encodeURIComponent(name)}`);
  return data;
};

export const getSuggestions = async (q) => {
  const { data } = await api.get(`/suggestions`, { params: { q } });
  return data;
};

export const getAllPincodes = async (page = 1, limit = 20) => {
  const { data } = await api.get(`/all`, { params: { page, limit } });
  return data;
};
