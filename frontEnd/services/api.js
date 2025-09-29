import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_BASE;

export const loginUser = (data) =>
  axios.post(`${baseURL}/login`, data, { withCredentials: true });

export const signupUser = (data) =>
  axios.post(`${baseURL}/signup`, data, { withCredentials: true });

export const fetchProjects = (token) =>
  axios.get(`${baseURL}/projects`, { headers: { Authorization: token } });

export const addProject = (data, token) =>
  axios.post(`${baseURL}/projects`, data, { headers: { Authorization: token } });

export const getPresignedUrl = (data, token) =>
  axios.post(`${baseURL}/getPresignedUrl`, data, { headers: { Authorization: token } });
