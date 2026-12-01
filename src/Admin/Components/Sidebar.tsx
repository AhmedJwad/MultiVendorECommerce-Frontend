import { useState, type ReactNode } from "react";
import {
    Avatar,
    Box,
    Collapse,
    Drawer,
    InputBase,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import StoreIcon from "@mui/icons-material/Store";
import CategoryIcon from "@mui/icons-material/Category";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import SearchIcon from "@mui/icons-material/Search";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
type MenuItem = {
    key: string;
    icon: ReactNode;
    path: string;
};
const menuItems: MenuItem[] = [
    { key: "Stores", icon: <StoreIcon />, path: "stores" },
    { key: "Categories", icon: <CategoryIcon />, path: "/categories" },
    { key: "Products", icon: <InventoryIcon />, path: "/products" },
    { key: "Orders", icon: <ShoppingCartIcon />, path: "/orders" },
    { key: "Users", icon: <PeopleIcon />, path: "/users" },
    { key: "Settings", icon: <SettingsIcon />, path: "/settings" },
];

const dashboardSubItems: string[] = ["Dashboard v1", "Dashboard v2", "Dashboard v3"];

const drawerWidth = 260;
const collapsedWidth = 72;

type SidebarProps = {
    open: boolean;
    onClose: () => void;
};

const Sidebar = ({ open, onClose }: SidebarProps) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { t } = useTranslation();
    const [dashboardOpen, setDashboardOpen] = useState<boolean>(true);
    const [selected, setSelected] = useState<string>("Dashboard v1");
    const theme = useTheme();
    const isRtl = theme.direction === "rtl";
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const collapsed = !isMobile && !open;
   
    const collapsedButtonSx = {
        minHeight: 48,
        justifyContent: collapsed ? "center" : "flex-start",
        px: collapsed ? 0 : 2,
    } as const;

    const collapsedIconSx = {
        color: "inherit",
        minWidth: 0,
        width: collapsed ? "100%" : 36,
        justifyContent: "center",
        display: "flex",
    } as const;
   
    const renderMenuButton = (
        icon: ReactNode,
        text: string,
        isSelected: boolean,
        onClick: () => void
    ) => {
        const button = (
            <ListItemButton
                selected={isSelected}
                onClick={onClick}
                sx={{
                    ...collapsedButtonSx,
                    "&.Mui-selected": {
                        bgcolor: "rgba(255,255,255,0.08)",
                        color: "#fff",
                    },
                    "&.Mui-selected:hover": {
                        bgcolor: "rgba(255,255,255,0.12)",
                    },
                }}
            >
                <ListItemIcon sx={collapsedIconSx}>{icon}</ListItemIcon>             
                {!collapsed && <ListItemText primary={text} />}
            </ListItemButton>
        );
       
        return collapsed ? (
            <Tooltip key={text} title={text} placement={isRtl ? "left" : "right"}>
                {button}
            </Tooltip>
        ) : (
            <Box key={text}>{button}</Box>
        );
    };

    const drawerContent = (
        <>           
            <Toolbar sx={{ ...collapsedButtonSx, gap: 1.5, minHeight: "64px !important" }}>
                <Box sx={collapsedIconSx}>
                    <Avatar sx={{ bgcolor: "#495057", width: 34, height: 34 }}>
                        <DashboardCustomizeIcon fontSize="small" />
                    </Avatar>
                </Box>
                {!collapsed && (
                    <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600, whiteSpace: "nowrap" }}>
                        AdminLTE 4
                    </Typography>
                )}
            </Toolbar>

            <Box sx={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }} />

            {!collapsed && (
                <Box sx={{ px: 2, py: 1 }}>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            bgcolor: "#2c3440",
                            borderRadius: 1,
                            px: 1,
                            py: 0.5,
                        }}
                    >
                        <SearchIcon fontSize="small" sx={{ color: "#8a94a6", mr: 1 }} />
                        <InputBase
                            placeholder={t("filterMenu")}
                            sx={{ color: "#fff", fontSize: 14, width: "100%" }}
                        />
                    </Box>
                </Box>
            )}

            <Box sx={{ overflow: "auto" }}>
                <List component="nav" disablePadding>                 
                    {collapsed ? (
                        <Tooltip title="Dashboard" placement={isRtl ? "left" : "right"}>
                            <ListItemButton sx={collapsedButtonSx}>
                                <ListItemIcon sx={collapsedIconSx}>
                                    <DashboardIcon />
                                </ListItemIcon>
                            </ListItemButton>
                        </Tooltip>
                    ) : (
                        <ListItemButton
                            onClick={() => setDashboardOpen(!dashboardOpen)}
                            sx={collapsedButtonSx}
                        >
                            <ListItemIcon sx={collapsedIconSx}>
                                <DashboardIcon />
                            </ListItemIcon>
                            <ListItemText primary={t("dashboard")} />
                            {dashboardOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                        </ListItemButton>
                    )}

                    <Collapse in={dashboardOpen && !collapsed} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                            {dashboardSubItems.map((key) => (
                                <ListItemButton
                                    key={key}
                                    selected={selected === key}
                                    onClick={() => {
                                        setSelected(key);
                                        if (isMobile) onClose();
                                    }}
                                    sx={{
                                        pl: 6,
                                        "&.Mui-selected": {
                                            bgcolor: "rgba(255,255,255,0.08)",
                                            color: "#fff",
                                        },
                                        "&.Mui-selected:hover": {
                                            bgcolor: "rgba(255,255,255,0.12)",
                                        },
                                    }}
                                >
                                    <ListItemText primary={t(key)} />
                                </ListItemButton>
                            ))}
                        </List>
                    </Collapse>
                
                   {menuItems.map((item) =>
                            renderMenuButton(
                                item.icon,
                                t(item.key),                          
                                pathname.startsWith(item.path),       
                                () => {
                                    navigate(item.path);
                                    if (isMobile) onClose();
                                }
                            )
                        )}
                </List>
            </Box>
        </>
    );

    return (
        <Drawer            
            variant={isMobile ? "temporary" : "permanent"}
            open={isMobile ? open : true}
            onClose={onClose}
            ModalProps={{ keepMounted: true }}
            sx={{
                width: isMobile ? drawerWidth : collapsed ? collapsedWidth : drawerWidth,
                flexShrink: 0,
                whiteSpace: "nowrap",
                transition: (t) => t.transitions.create("width", { duration: t.transitions.duration.shortest }),
                "& .MuiDrawer-paper": {
                    width: isMobile ? drawerWidth : collapsed ? collapsedWidth : drawerWidth,
                    boxSizing: "border-box",
                    overflowX: "hidden",
                    transition: (t) => t.transitions.create("width", { duration: t.transitions.duration.shortest }),
                    backgroundColor: "#343a40",
                    color: "#c2c7d0",
                    borderRight: "none",
                },
            }}
        >
            {drawerContent}
        </Drawer>
    );
};

export default Sidebar;