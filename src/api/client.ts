import axios from 'axios';
import { Platform } from 'react-native';

// IMPORTANT: change this to match how you run your backend
// - Android emulator -> 10.0.2.2
// - iOS simulator    -> localhost
// - Physical device  -> your machine's LAN IP, e.g. 192.168.1.5
const LOCAL_IP = '192.168.1.5'; // <-- change this for physical device testing

const BASE_URL = Platform.select({
  android: 'http://10.0.2.2:5000/api',
  ios: 'http://localhost:5000/api',
  default: `http://${LOCAL_IP}:5000/api`,
});

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export default api;
