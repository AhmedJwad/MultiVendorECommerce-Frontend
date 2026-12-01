import type { Store } from "../Models/store";
import type { StoreQueryParams } from "../Models/storeQueryParams";
import httpService from "../Services/httpService";

export const storeRepository ={
    getAll:(params: StoreQueryParams)=>{
      return  httpService.get<Store[]>("Store", params)
    }
}