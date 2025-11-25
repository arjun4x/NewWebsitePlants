// utils/api.ts
import axios from "axios";

export const api = async (endpoint: string, data?: unknown, method: "POST" | "GET" = "POST") => {
  try {
    const res = await axios({
      url: `${process.env.NEXT_PUBLIC_LOCAL_URL || "http://localhost:3000/"}${endpoint}`,
      method,
      data:data,
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res.data;
  } catch (err) {
      const error = err as Error;
       console.log(error.message);
    // throw error.response?.data || { error: "Network error" };
  }
};


export const api2 = async (endpoint: string, method: "POST" | "GET" , data?: unknown) => {
  try {
    const res = await axios({
      url: `${process.env.NEXT_PUBLIC_LOCAL_URL || "http://localhost:3000/"}${endpoint}`,
      method,
      data:data,
      headers: {
        "Content-Type": "application/json",
      },
    });
    return res.data;
  } catch (err) {
      const error = err as Error;
       console.log(error.message);
    // throw error.response?.data || { error: "Network error" };
  }
};
