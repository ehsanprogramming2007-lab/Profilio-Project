// import axios from "axios";

// const axiosIntance = axios.create({
//     baseURL: import.meta.env.VITE_API_URL,
// })

// export default axiosIntance;
import axios from "axios";

const axiosIntance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "x-api-key": import.meta.env.VITE_API_KEY,
  },
});

export default axiosIntance;