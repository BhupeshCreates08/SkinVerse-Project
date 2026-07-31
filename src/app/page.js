import BannerSection from "./components/home-component/BannerSection";
import CustomerReviews from "./components/home-component/CustomerReviews";
import LatestProducts from "./components/home-component/LatestProducts";

export default function Home() {
  return (
    <>
      <BannerSection/>
      <LatestProducts/>
      <CustomerReviews/>
    </>
  );
}