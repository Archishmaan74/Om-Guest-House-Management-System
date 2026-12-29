import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
} from "@mui/material";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";
import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

import StyledNavbar from "./NavbarStyles";
import LoginModal from "../Modals/LoginModal/LoginModal";
import SignUpModal from "../Modals/SignUpModal/SignUpModal";
import ProfileModal from "../Modals/ProfileModal/ProfileModal";
import { AppConstants } from "../../constants/om.constants";
import { useGetMyProfileQuery } from "../../app/services/authApi";
import { useAppDispatch } from "../../app/hooks";
import baseApi from "../../app/services/baseApi";

const Navbar = () => {
  const dispatch = useAppDispatch();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const [authToken, setAuthToken] = useState<string | null>(() =>
    localStorage.getItem(AppConstants.AUTH_TOKEN_KEY),
  );

  const { data: profileResponse, error: profileError } = useGetMyProfileQuery(
    undefined,
    {
      skip: !authToken,
    },
  );

  const profile = profileResponse?.data;

  const isUnauthorized =
    !!profileError && "status" in profileError && profileError.status === 401;

  useEffect(() => {
    if (isUnauthorized) {
      localStorage.removeItem(AppConstants.AUTH_TOKEN_KEY);
    }
  }, [isUnauthorized]);

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  const openLoginModal = () => {
    closeDrawer();
    setIsSignUpModalOpen(false);
    setIsLoginModalOpen(true);
  };

  const openSignUpModal = () => {
    closeDrawer();
    setIsLoginModalOpen(false);
    setIsSignUpModalOpen(true);
  };

  const openProfileModal = () => {
    closeDrawer();
    setIsProfileModalOpen(true);
  };

  const handleLoginSuccess = (token: string) => {
    localStorage.setItem(AppConstants.AUTH_TOKEN_KEY, token);
    dispatch(baseApi.util.resetApiState());
    setAuthToken(token);
    setIsLoginModalOpen(false);
  };

  const handleProfileUpdated = (token: string) => {
    localStorage.setItem(AppConstants.AUTH_TOKEN_KEY, token);
    dispatch(baseApi.util.resetApiState());
    setAuthToken(token);
  };

  const handleLogout = () => {
    localStorage.removeItem(AppConstants.AUTH_TOKEN_KEY);
    dispatch(baseApi.util.resetApiState());
    setAuthToken(null);
    setIsProfileModalOpen(false);
  };

  const firstName = profile?.name.trim().split(/\s+/)[0] ?? "";

  const renderAuthenticationActions = () => {
    if (authToken && !isUnauthorized) {
      if (profile) {
        return (
          <Button
            className="navbar-profile-button"
            startIcon={
              <Avatar className="navbar-profile-avatar">
                <PersonOutlineOutlinedIcon />
              </Avatar>
            }
            onClick={openProfileModal}
          >
            {firstName}
          </Button>
        );
      }

      return (
        <Box className="navbar-profile-loading">
          <Avatar className="navbar-profile-avatar">
            <PersonOutlineOutlinedIcon />
          </Avatar>
        </Box>
      );
    }

    return (
      <>
        <Button
          className="navbar-login-button"
          startIcon={<LoginOutlinedIcon />}
          onClick={openLoginModal}
        >
          Login
        </Button>

        <Button
          className="navbar-signup-button"
          startIcon={<PersonAddAlt1OutlinedIcon />}
          onClick={openSignUpModal}
        >
          Sign Up
        </Button>
      </>
    );
  };

  return (
    <StyledNavbar>
      <AppBar position="static" elevation={0} color="transparent">
        <Toolbar className="navbar-toolbar" disableGutters>
          <Link
            to="/"
            className="navbar-brand"
            aria-label="OM Guest House home"
          >
            <Box className="navbar-logo">
              <ApartmentOutlinedIcon />
            </Box>

            <Box className="navbar-brand-copy">
              <Typography component="span" className="navbar-brand-name">
                OM Guest House
              </Typography>

              <Typography component="span" className="navbar-brand-subtitle">
                Comfort. Care. Hospitality.
              </Typography>
            </Box>
          </Link>

          <Box
            component="nav"
            className="navbar-navigation"
            aria-label="Main navigation"
          >
            <NavLink to="/" end className="navbar-link">
              <HomeOutlinedIcon />
              <span>Home</span>
            </NavLink>

            <NavLink to="/rooms" className="navbar-link">
              <BedOutlinedIcon />
              <span>Rooms</span>
            </NavLink>

            <NavLink to="/about" className="navbar-link">
              <InfoOutlinedIcon />
              <span>About</span>
            </NavLink>

            <NavLink to="/contact" className="navbar-link">
              <PhoneOutlinedIcon />
              <span>Contact</span>
            </NavLink>
          </Box>

          <Box className="navbar-actions">
            <IconButton
              className="navbar-theme-button"
              aria-label="Light and dark mode (coming soon)"
              title="Light and dark mode"
              disabled
            >
              <LightModeOutlinedIcon className="theme-light-icon" />
              <DarkModeOutlinedIcon className="theme-dark-icon" />
            </IconButton>

            {renderAuthenticationActions()}
          </Box>

          <Box className="navbar-mobile-actions">
            <IconButton
              className="navbar-theme-button"
              aria-label="Light and dark mode (coming soon)"
              title="Light and dark mode"
              disabled
            >
              <LightModeOutlinedIcon className="theme-light-icon" />
              <DarkModeOutlinedIcon className="theme-dark-icon" />
            </IconButton>

            <IconButton
              className="navbar-menu-button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isDrawerOpen}
            >
              <MenuOutlinedIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={isDrawerOpen}
        onClose={closeDrawer}
        className="navbar-drawer"
        ModalProps={{ keepMounted: true }}
      >
        <Box className="drawer-header">
          <Link to="/" className="drawer-brand" onClick={closeDrawer}>
            <Box className="navbar-logo">
              <ApartmentOutlinedIcon />
            </Box>

            <Typography className="navbar-brand-name">
              OM Guest House
            </Typography>
          </Link>

          <IconButton onClick={closeDrawer} aria-label="Close navigation menu">
            <CloseOutlinedIcon />
          </IconButton>
        </Box>

        <Box
          component="nav"
          className="drawer-navigation"
          aria-label="Mobile navigation"
        >
          <NavLink to="/" end className="drawer-nav-link" onClick={closeDrawer}>
            <HomeOutlinedIcon />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/rooms"
            className="drawer-nav-link"
            onClick={closeDrawer}
          >
            <BedOutlinedIcon />
            <span>Rooms</span>
          </NavLink>

          <NavLink
            to="/about"
            className="drawer-nav-link"
            onClick={closeDrawer}
          >
            <InfoOutlinedIcon />
            <span>About</span>
          </NavLink>

          <NavLink
            to="/contact"
            className="drawer-nav-link"
            onClick={closeDrawer}
          >
            <PhoneOutlinedIcon />
            <span>Contact</span>
          </NavLink>
        </Box>

        <Box className="drawer-theme-placeholder">
          <LightModeOutlinedIcon />
          <Typography component="span">Light / Dark Mode</Typography>
          <DarkModeOutlinedIcon />
        </Box>

        <Box className="drawer-actions">{renderAuthenticationActions()}</Box>
      </Drawer>

      <LoginModal
        open={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSwitchToSignUp={openSignUpModal}
        onLoginSuccess={handleLoginSuccess}
      />

      <SignUpModal
        open={isSignUpModalOpen}
        onClose={() => setIsSignUpModalOpen(false)}
        onSwitchToLogin={openLoginModal}
      />

      {profile && isProfileModalOpen && !isUnauthorized && (
        <ProfileModal
          open={isProfileModalOpen}
          profile={profile}
          onClose={() => setIsProfileModalOpen(false)}
          onProfileUpdated={handleProfileUpdated}
          onLogout={handleLogout}
        />
      )}
    </StyledNavbar>
  );
};

export default Navbar;
