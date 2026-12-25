import { CircularProgress } from "@mui/material";
import ApartmentIcon from "@mui/icons-material/Apartment";
import { StyledLoader } from "./LoaderStyles";

interface LoaderProps {
  small?: boolean;
}

const Loader = ({ small = false }: LoaderProps) => (
  <StyledLoader small={small}>
    <ApartmentIcon className="loader-hotel-icon" />

    <div className="loader-brand">OM GUEST HOUSE</div>

    <CircularProgress className="loader-spinner" size={small ? 22 : 40} />

    <div className="loader-message">Preparing your experience...</div>
  </StyledLoader>
);

export default Loader;
