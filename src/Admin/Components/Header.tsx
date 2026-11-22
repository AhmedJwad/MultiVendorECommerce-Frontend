import {
    AppBar,
    Avatar,
    Badge,
    Box,
    IconButton,
    InputBase,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Toolbar,
    Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import TranslateIcon from "@mui/icons-material/Translate";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import React, { useState } from "react";
import CheckIcon from '@mui/icons-material/Check';
import { useTranslation } from "react-i18next";
const drawerWidth = 260;
const collapsedWidth = 72;
type HeaderProps = {
    onMenuClick?: () => void;
    sidebarOpen?: boolean;
};
const { t, i18n } = useTranslation();
const Header = ({ onMenuClick, sidebarOpen = true }: HeaderProps) => {    
    const currentDrawerWidth = sidebarOpen ? drawerWidth : collapsedWidth;
    //language
    const currentLang = i18n.language?.startsWith("ar") ? "ar" : "en";
    const [anchorEl, setAnchorEl]=useState<null | HTMLElement>(null);
    const open =Boolean(anchorEl);
    const[lang, setLang]=useState("en");
    const handleOpen=(e:React.MouseEvent<HTMLElement>)=>{
        setAnchorEl(e.currentTarget)
    }
    const handleClose=()=>setAnchorEl(null);
    const handleSelect=(code:string)=>{
       i18n.changeLanguage(code);
        handleClose();
    }


    return (
        <AppBar
            position="fixed"
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1,               
                backgroundColor: "#fff",
                color: "#1f2937",
                boxShadow: "none",
                borderBottom: "1px solid #e5e7eb",               
                width: { md: `calc(100% - ${currentDrawerWidth}px)` },
                marginInlineStart: { md: `${currentDrawerWidth}px` },
                transition: (t) =>
                    t.transitions.create(["width", "margin"], {
                        duration: t.transitions.duration.shortest,
                    }),
            }}
        >
            <Toolbar sx={{ gap: 1.5 }}>              
                <IconButton color="inherit" onClick={onMenuClick}>
                    <MenuIcon />
                </IconButton>              
                <Typography variant="subtitle1" noWrap sx={{ display: { xs: "none", sm: "block" } }}>
                    Multi-Vendor E-Commerce
                </Typography>
              
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        bgcolor: "#f3f4f6",
                        borderRadius: 1,
                        px: 1.5,
                        py: 0.5,
                        ml: 3,
                        width: 260,
                    }}
                >
                    <SearchIcon fontSize="small" sx={{ color: "#9ca3af", mr: 1 }} />
                    <InputBase placeholder="Search..." sx={{ fontSize: 14, width: "100%" }} />
                </Box>

                <Box sx={{ flexGrow: 1 }} />
                <IconButton color="inherit">
                    <Badge badgeContent={3} color="error">
                       
                    </Badge>
                </IconButton>

                <IconButton color="inherit">
                    <Badge badgeContent={15} color="warning">
                        <NotificationsIcon />
                    </Badge>
                </IconButton>

                 <IconButton
                    color="inherit"
                    onClick={handleOpen}
                    aria-controls={open ? "language-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                >
                    <TranslateIcon />
                </IconButton>               
                <Menu
                    id="language-menu"
                    anchorEl={anchorEl}          
                    open={open}                  
                    onClose={handleClose}        
                    transformOrigin={{ horizontal: "right", vertical: "top" }}
                    anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                    slotProps={{
                        paper: {
                            elevation: 4,
                            sx: {
                                mt: 1,
                                minWidth: 180,
                                borderRadius: 2,
                                border: "1px solid #e5e7eb",
                            },
                        },
                    }}
                >
                   <MenuItem
                        selected={currentLang === "en"}
                        onClick={() => handleSelect("en")}
                        sx={{ py: 1.2 }}
                    >
                        <ListItemIcon sx={{ fontSize: 20, minWidth: 36 }}>🇬🇧</ListItemIcon>
                        <ListItemText>English</ListItemText>
                        {currentLang === "en" && <CheckIcon fontSize="small" color="primary" />}
                    </MenuItem>
                   
                    <MenuItem
                        selected={currentLang === "ar"}
                        onClick={() => handleSelect("ar")}
                        sx={{ py: 1.2 }}
                    >
                        <ListItemIcon sx={{ fontSize: 20, minWidth: 36 }}>🇮🇶</ListItemIcon>
                        <ListItemText>العربية</ListItemText>
                        {currentLang === "ar" && <CheckIcon fontSize="small" color="primary" />}
                    </MenuItem>
                </Menu>
               

                <IconButton color="inherit">
                    <FullscreenIcon />
                </IconButton>

                <IconButton color="inherit">
                    <Brightness4Icon />
                </IconButton>
               
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, ml: 1 }}>
                    <Avatar
                        alt="Alexander Pierce"
                        src="/avatar-placeholder.png"
                        sx={{ width: 32, height: 32 }}
                    />
                    <Typography sx={{ display: { xs: "none", sm: "block" } }}>
                        Alexander Pierce
                    </Typography>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;