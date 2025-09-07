import ContactForm from "../../components/ContactForm/ContactForm";
import ProductList from "../ProductList/ProductList";
import Highlights from "../../components/Highlights/Highlights";
import VideoSection from "../../components/VideoSection/VideoSection";

const Home = () => {
  return (
    <>
      <div className="hero-banner">
        <img
          src="images/Organic-Atta_LS.jpg"
          alt="Premium Atta"
          className="hero-banner-image"
        />
        <div className="hero-banner-content">
          <img
            src="/images/SS_AttaLogo.png" // <-- place your FSSAI logo in /public/images/
            alt="FSSAI Certified"
            className="fssai-logo"
          />
          <h2>Premium Quality Atta for Your Family</h2>
          <p>
            Fresh, pure, and nutritious wheat flour delivered to your doorstep
          </p>
        </div>
      </div>
      <ProductList />
      <Highlights toggleShopNow={() => window.location.replace("/products")} />
      <VideoSection />
      <ContactForm />
    </>
  );
};

export default Home;
