import { useEffect, useMemo, useState, type ReactNode } from "react";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import i18n from "../i18n";


const cacheRtl=createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

const cacheLtr = createCache({
  key: "muiltr",
});

const isArabic=(lang?:string)=>!!lang && lang.startsWith("ar");
const RtlProvider=({children}:{children:ReactNode})=>{
const [isRtl, setIsRtl]=useState<boolean>(isArabic(i18n.language));

useEffect(()=>{
    const onChange=(lang:string)=>setIsRtl(isArabic(lang));
    i18n.on("languageChanged", onChange);
    return ()=>{
    i18n.off("languageChanged", onChange)
    };    
},[])

const direction=isRtl? "rtl":"ltr";
const theme=useMemo(()=> createTheme({direction}),[direction]);
return(
    <CacheProvider value={isRtl ? cacheRtl: cacheLtr}>
        <ThemeProvider theme={theme}>
            <CssBaseline/>            
            {children}            
        </ThemeProvider>
    </CacheProvider>
)

    
}
export default RtlProvider;