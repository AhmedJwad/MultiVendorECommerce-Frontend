
import axios from "axios";
import type { HttpResponseWrapper } from "../Repositories/httpResponseWrapper";
const baseURL="https://localhost:44387/api/";

export const axiosInstance =axios.create({
    baseURL,
    timeout:30000,
    headers:{"Content-Type": "application/json"},
});

const extractErrorMessage=(errorData: any):string => {
    if(!errorData) return "An unexpected error has occurred.";
    if(typeof errorData==="string") return errorData;
    if(typeof errorData.message==="string") return errorData.message;
    return JSON.stringify(errorData);
}

const request=async<T>(call:()=> Promise<{data:T; status:number}>):Promise<HttpResponseWrapper<T>> =>{
try {
    const response=await call();
    return {response:response.data, error:false, statusCode:response.status}    
} catch (error:any) {
   return{
    response:null,
    error:true,
    statusCode:error.response?.status ?? 500,
    message:extractErrorMessage(error.response?.data),
   }}
};

const httpService ={
    get: <T>(url: string, params: Record<string, any> | null =null )=>
        request<T>(()=> axiosInstance.get(url, {params})),
    post: <T>(url: string, data?: any) =>
        request<T>(() => axiosInstance.post(url, data)),
   put: <T>(url: string, data?: any) =>
        request<T>(() => axiosInstance.put(url, data)),
   delete: <T>(url: string) =>
        request<T>(() => axiosInstance.delete(url)),
}

export default httpService;