import axios from 'axios';

export const jikanClient = axios.create({
  baseURL: 'https://api.jikan.moe/v4',
});
