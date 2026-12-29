// import axios from "axios";

// const axiosComents = axios.create({
//     baseURL: import.meta.env.VITE_COMENTS_API_URL,
// })

// export default axiosComents;
import axios from "axios";

const axiosComents = axios.create({
  baseURL: import.meta.env.VITE_COMENTS_API_URL,
  headers: {
    "x-api-key": import.meta.env.VITE_COMENTS_API_URL,
  },
});

export default axiosComents;