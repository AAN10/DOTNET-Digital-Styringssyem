/**
 * Oppsett for kommunisering med backend
 * Brukes av alle de andre klassene som kommuniserer med backend
 * 
 * @author Kjartan Øyen og Abdallah Amidu Ndikumana
 */

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5150/api", 
  withCredentials: false,  // endre denne når vi skal bruke cookies
  headers: {
    "Accept": "application/json",
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Origin, X-Requested-With, Content-Type, Accept',
  },
});

export default api;
