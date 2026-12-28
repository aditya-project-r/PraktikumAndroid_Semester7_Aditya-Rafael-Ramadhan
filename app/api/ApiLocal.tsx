import axios from "axios";
 
const ApiLocal = axios.create({ 
  baseURL: "http://192.168.10.2/api_prodi/api", 
  responseType: "json", 
}); 
 
export default ApiLocal; 