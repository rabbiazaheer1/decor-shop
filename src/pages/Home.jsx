import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductSection from "../components/ProductSection";
import Banner from "../components/Banner";
import Features from "../components/Features";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <ProductSection />
      <Banner />
      <Features />
      <Newsletter />
    </>
  );
}
