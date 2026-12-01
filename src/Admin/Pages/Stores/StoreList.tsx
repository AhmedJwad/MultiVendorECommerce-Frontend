import { Alert, Box, CircularProgress, Typography } from "@mui/material"
import { useTranslation } from "react-i18next";
import { useStores } from "./useStores";

const StoreList=()=>{
    //language
  const { t, i18n } = useTranslation();
  const { stores, loading, error}=useStores({
    page:1,
    language:i18n.language.slice(0,2)
  })
    return (
        <Box sx={{p:3}}>
            <Typography variant="h4" gutterBottom>
                  {t("stores")}
            </Typography>   
            {loading && <CircularProgress/>}  
            {error && <Alert severity="error">{error}</Alert>}   
            {stores.map((store)=>(
                <Typography key={store.id}>
                    {store.storeTranslations[0]?.name}
                </Typography>
            ))}         
        </Box>
    )
}

export default StoreList;