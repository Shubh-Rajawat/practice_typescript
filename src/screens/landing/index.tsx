// import { useContext } from "react";
import Hero from "@/components/landing/hero";
import HowWorks from "@/components/landing/howWorks";
import Schedule from "@/components/landing/schedule";
import Video from "@/components/landing/video";
import "./styles.css";
import AppLayout from "@/layout";
import FAQ from "@/components/landing/faq";
import Footer from "@/components/footer";

export default function index() {
  // const { translation } = useContext(LanguageContext);

  return (
    <AppLayout navbarContainerType="container">
      <Hero />
      <Schedule />
      <Video />
      <HowWorks />
      <FAQ />
      <Footer />
    </AppLayout>
  );
}
