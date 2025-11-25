// app/lib/apiHelper.ts
import { NextResponse } from "next/server";
import axios, { AxiosError } from "axios";
import { api } from '../apiutils/apiInstance';

interface RequestBody {
  [key: string]: any;
}

interface ApiResponse<T = any> {
  message?: string;
  data?: T;
  error?: string;
}





// export const handleApiRequest = async (method: string, url: string, data?: any) => {
//   try {

//     console.log("jjjjjjjjjjjjjjjjjj");

//     const config: {method: string , url :string} = {
//       method,
//       url,
//     };

//     // Handle GET vs POST properly
//     if (method.toLowerCase() === "get") {
//       config.params = data; // For query parameters
//     } else {
//       config.data = data; // For POST, PUT, PATCH, etc.
//     }

//     console.log("jjjjjjjjjjjjjjjjjj11111111111",data);
//     const response = await formDataApi.post("/admin/homeCuroselManagement", data);
//     // const response = await formDataApi.request(config);

//     return response.data;
//   } catch (error: any) {
//     console.error("❌ API Request Failed:", error.response?.data || error.message);
//     throw error.response?.data || error;
//   }
// };

// import { formDataApi } from "./axiosInstance"; // adjust path

// export const handleApiRequest = async (method: string, url: string, data?: any , contentType : any) => {
//   try {
//     console.log("📤 Sending:", method, url);

//     let response;

//     if (method.toLowerCase() === "get") {
//       // ✅ GET → use query params
//       response = await formDataApi.get(url, { params: data });
//     } else if (method.toLowerCase() === "post") {
//       console.log(data,'nnnnnnnnnnnnnnnnnnnnn');

//       // ✅ POST → handle FormData or JSON automatically
//       response = await formDataApi.post(url, data);
//     } else if (method.toLowerCase() === "put") {
//       response = await formDataApi.put(url, data);
//     } else if (method.toLowerCase() === "delete") {
//       response = await formDataApi.delete(url, { data });
//     } else {
//       throw new Error(`Unsupported method: ${method}`);
//     }

//     return response.data;
//   } catch (error: any) {
//     console.error("❌ API Request Failed:", error.response?.data || error.message);
//     throw error.response?.data || error;
//   }
// };

export const handleApiRequest = async (
  method: string,
  url: string,
  data?: any,
  contentType?: string
) => {
  try {
    console.log("📤 Sending:", method, url);

    const lowerMethod = method.toLowerCase();
    const config: any = { method: lowerMethod, url, headers: {} };

    // Detect FormData
    if (data instanceof FormData || (contentType && contentType.includes("multipart/form-data"))) {
      config.data = data;
      config.headers["Content-Type"] = "multipart/form-data";
    } else if (contentType && contentType.includes("application/json")) {
      config.data = data;
      config.headers["Content-Type"] = "application/json";
    } else if (lowerMethod === "get" || lowerMethod === "delete") {
      config.params = data;
    } else {
      config.data = data;
    }

    const response = await api.request(config); // ✅ use your instance
    return response.data;
  } catch (error: any) {
    console.error("❌ API Request Failed:", error.response?.data || error.message);
    throw error.response?.data || error;
  }
};


