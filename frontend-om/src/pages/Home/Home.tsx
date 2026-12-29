import { useNavigate, useSearchParams } from "react-router";
import HeroSection from "../../components/Home/HeroSection/HeroSection";
import AvailabilitySection from "../../components/Home/AvailabilitySection/AvailabilitySection";
import FeaturedRooms from "../../components/Home/FeaturedRooms/FeaturedRooms";
import BenefitsSection from "../../components/Home/BenefitsSection/BenefitsSection";
import AboutSection from "../../components/Home/AboutSection/AboutSection";
import NearbyAttractions from "../../components/Home/NearbyAttractions/NearbyAttractions";
import LocationBanner from "../../components/Home/LocationBanner/LocationBanner";
import Loader from "../../components/Loader/Loader";
import ResetPasswordModal from "../../components/Modals/ResetPasswordModal/ResetPasswordModal";

import HomeStyles from "./HomeStyles";
import Spacer from "../../styledUtils/Spacer";
import { useGetMediaQuery } from "../../app/services/mediaApi";
import { useGetRoomCategoriesQuery } from "../../app/services/roomsApi";

const Home = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const resetToken = searchParams.get("token") ?? "";
  const isResetPasswordOpen =
    window.location.pathname === "/reset-password" && Boolean(resetToken);

  const { data: media = [], isLoading: isMediaLoading } =
    useGetMediaQuery("ROOM");

  const { data: rooms = [], isLoading: isRoomsLoading } =
    useGetRoomCategoriesQuery();

  const handleCloseResetPassword = () => {
    navigate("/", { replace: true });
  };

  if (isMediaLoading || isRoomsLoading) {
    return (
      <>
        <Loader />
        <ResetPasswordModal
          open={isResetPasswordOpen}
          token={resetToken}
          onClose={handleCloseResetPassword}
        />
      </>
    );
  }

  return (
    <>
      <HomeStyles>
        <main>
          <HeroSection media={media} />

          <Spacer height={2} heightMd={2} />

          <AvailabilitySection />

          <Spacer height={3} heightMd={3} />

          <FeaturedRooms rooms={rooms} />

          <Spacer height={3} heightMd={3} />

          <BenefitsSection />

          <Spacer height={3} heightMd={3} />

          <AboutSection />

          <Spacer height={3} heightMd={3} />

          <NearbyAttractions />

          <Spacer height={3} heightMd={3} />

          <LocationBanner />
        </main>
      </HomeStyles>

      <ResetPasswordModal
        open={isResetPasswordOpen}
        token={resetToken}
        onClose={handleCloseResetPassword}
      />
    </>
  );
};

export default Home;
