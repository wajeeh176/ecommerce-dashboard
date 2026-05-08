import { useState } from "react";

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { alpha } from "@mui/material/styles";
import { useMediaQuery, useTheme } from "@mui/material";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import PersonAddAltRoundedIcon from "@mui/icons-material/PersonAddAltRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded";

import { logout } from "../features/auth/authSlice";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: DashboardRoundedIcon },
  { label: "Users", path: "/users", icon: PeopleAltRoundedIcon },
  { label: "Products", path: "/products", icon: Inventory2RoundedIcon },
  { label: "Orders", path: "/orders", icon: ReceiptLongRoundedIcon },
  { label: "Shipments", path: "/shipments", icon: LocalShippingRoundedIcon },
];

const fullDrawerWidth = 280;
const collapsedDrawerWidth = 88;

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);

  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isDesktopCollapsed = !isMobile && collapsed;
  const drawerWidth = isDesktopCollapsed ? collapsedDrawerWidth : fullDrawerWidth;

  const currentNavItem =
    navItems.find((item) => pathname === item.path) ?? navItems[0];

  const openProfileMenu = (event) => setProfileAnchorEl(event.currentTarget);
  const closeProfileMenu = () => setProfileAnchorEl(null);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const navigation = ({ compact = false }) => (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <Box
        sx={{
          px: compact ? 1.5 : 2.5,
          py: 2,
          minHeight: 88,
          display: "flex",
          alignItems: "center",
          justifyContent: compact ? "center" : "space-between",
          gap: 1.5,
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 3,
              display: "grid",
              placeItems: "center",
              color: "common.white",
              background: "linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)",
              boxShadow: "0 12px 24px rgba(37, 99, 235, 0.3)",
              flexShrink: 0,

            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 800, lineHeight: 1 }}>
              EA
            </Typography>
          </Box>

          {!compact && (
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                Ecommerce Admin
              </Typography>
            </Box>
          )}
        </Stack>

        {!isMobile && (
          <Tooltip
            title={isDesktopCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <IconButton
              onClick={() => setCollapsed((previous) => !previous)}
              sx={{
                color: "inherit",
              }}
            >
              {isDesktopCollapsed ? (
                <ChevronRightRoundedIcon />
              ) : (
                <ChevronLeftRoundedIcon />
              )}
            </IconButton>
          </Tooltip>
        )}
      </Box>

      <Divider sx={{ borderColor: "rgba(148, 163, 184, 0.16)" }} />

      <List sx={{ px: 1.5, py: 1.5, flex: 1 }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const selected = pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              component={Link}
              to={item.path}
              selected={selected}
              onClick={() => {
                if (isMobile) {
                  setMobileOpen(false);
                }
              }}
              sx={(muiTheme) => ({
                minHeight: 52,
                mb: 0.75,
                px: compact ? 1.5 : 2,
                justifyContent: compact ? "center" : "flex-start",
                color: selected ? muiTheme.palette.primary.main : "rgba(226, 232, 240, 0.8)",
                backgroundColor: selected
                  ? alpha(muiTheme.palette.primary.main, 0.16)
                  : "transparent",
                "&:hover": {
                  backgroundColor: alpha(muiTheme.palette.common.white, 0.06),
                },
                "&.Mui-selected": {
                  backgroundColor: alpha(muiTheme.palette.primary.main, 0.16),
                  color: "#ffffff",
                  "& .MuiListItemIcon-root": {
                    color: "#ffffff",
                  },
                },
              })}
            >
              <ListItemIcon
                sx={{
                  minWidth: compact ? 0 : 40,
                  color: selected ? "primary.main" : "rgba(226, 232, 240, 0.8)",
                  justifyContent: "center",
                }}
              >
                <Icon fontSize="small" />
              </ListItemIcon>
              {!compact && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontWeight: 600, fontSize: 14 }}
                />
              )}
            </ListItemButton>
          );
        })}
      </List>

      <Box
        sx={{
          p: 2,
          mt: "auto",
          borderTop: "1px solid rgba(148, 163, 184, 0.16)",
          display: compact ? "none" : "block",
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar sx={{ width: 40, height: 40, bgcolor: "rgba(255,255,255,0.1)" }}>
            <AccountCircleRoundedIcon />
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: "common.white" }}>
              Admin User
            </Typography>
            <Typography variant="caption" sx={{ color: "rgba(226, 232, 240, 0.72)" }}>
              Store operator
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={(muiTheme) => ({
          width: { xs: "100%", md: `calc(100% - ${drawerWidth}px)` },
          ml: { xs: 0, md: `${drawerWidth}px` },
          zIndex: muiTheme.zIndex.drawer + 1,
          backdropFilter: "blur(18px)",
          backgroundColor: alpha(muiTheme.palette.background.paper, 0.86),
          borderBottom: "1px solid",
          borderColor: "divider",
          color: "text.primary",
          transition: muiTheme.transitions.create(["width", "margin"], {
            duration: muiTheme.transitions.duration.standard,
          }),
        })}
      >
        <Toolbar sx={{ minHeight: 76, gap: 1 }}>
          <IconButton
            onClick={() => setMobileOpen(true)}
            sx={{ display: { xs: "inline-flex", md: "none" } }}
          >
            <MenuRoundedIcon />
          </IconButton>

          <Box sx={{ minWidth: 0, display: { xs: "none", sm: "block" } }}>
            <Typography variant="h5" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
              {currentNavItem.label}
            </Typography>
          </Box>

 

          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ ml: "auto" }}>


            <Tooltip title="Account">
              <IconButton onClick={openProfileMenu} sx={{ p: 0.25 }}>
                <Avatar sx={{ width: 38, height: 38, bgcolor: "primary.main", fontSize: 14, fontWeight: 700 }}>
                  AD
                </Avatar>
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 }, }} aria-label="mailbox folders">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              width: 300,
              boxSizing: "border-box",
              borderRight: 0,
              background:
                "linear-gradient(180deg, rgba(15, 23, 42, 0.98) 0%, rgba(15, 23, 42, 0.96) 100%)",
            },
          }}
        >
          {navigation({ compact: false })}
        </Drawer>

        <Drawer
          variant="permanent"
          open
          sx={(theme) => ({
            display: { xs: "none", md: "block" },
            width: drawerWidth,
            flexShrink: 0,
            transition: theme.transitions.create("width", {
              duration: theme.transitions.duration.standard,
            }),
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              borderRight: "1px solid rgba(148, 163, 184, 0.16)",
              overflowX: "hidden",
              transition: theme.transitions.create("width", {
                duration: theme.transitions.duration.standard,
              }),
            },
          })}
        >
          {navigation({ compact: isDesktopCollapsed })}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          minHeight: "100vh",
          backgroundColor: "background.default",
        }}
      >
        <Toolbar sx={{ minHeight: 76 }} />
        <Box sx={{ px: { xs: 2, sm: 3, lg: 4 }, py: { xs: 2, sm: 3, lg: 4 } }}>
          {children}
        </Box>
      </Box>

      <Menu
        anchorEl={profileAnchorEl}
        open={Boolean(profileAnchorEl)}
        onClose={closeProfileMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 200,
            borderRadius: 3,
            boxShadow: "0 18px 50px rgba(15, 23, 42, 0.12)",
          },
        }}
      >
        <MenuItem onClick={closeProfileMenu}>
          <ListItemIcon>
            <AccountCircleRoundedIcon fontSize="small" />
          </ListItemIcon>
          Profile
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => {
            closeProfileMenu();
            handleLogout();
          }}
        >
          <ListItemIcon>
            <LogoutRoundedIcon fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
}
