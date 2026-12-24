import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";

import ContactUs from "./pages/ContactUs/ContactUs";
import Home from "./pages/Home/Home";
import Rooms from "./pages/Rooms/Rooms";
import AppLayout from "./AppLayout";
import PublicLayout from "./PublicLayout";
import theme from "./theme/theme";
import { Provider } from "react-redux";
import store from "./app/store";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms/:id" element={<div>Room Details</div>} />
        <Route path="/about" element={<div>About Us</div>} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/login" element={<div>Login</div>} />
        <Route path="/signup" element={<div>Sign Up</div>} />
      </Route>

      <Route element={<AppLayout />}>
        <Route path="/booking" element={<div>Booking</div>} />
        <Route path="/my-bookings" element={<div>My Bookings</div>} />
        <Route path="/profile" element={<div>Profile</div>} />
      </Route>
    </>,
  ),
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <Provider store={store}>
        <CssBaseline />
        <RouterProvider router={router} />
      </Provider>
    </ThemeProvider>
  </StrictMode>,
);
