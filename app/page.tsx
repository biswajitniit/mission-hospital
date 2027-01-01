import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import SearchSection from "./components/SearchSection";
import DepartmentsSection from "./components/DepartmentsSection";
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import DoctorsSection from "./components/DoctorsSection";
import HealthPackagesSection from "./components/HealthPackagesSection";
import PatientFeedbackSection from "./components/PatientFeedbackSection";
import HealthBlogSection from "./components/HealthBlogSection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import FloatingWidgets from "./components/FloatingWidgets";
import HomeScripts from "./components/HomeScripts";

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <SearchSection />
      <DepartmentsSection />
      <WhyChooseUsSection />
      <DoctorsSection />
      <HealthPackagesSection />
      <PatientFeedbackSection />
      <HealthBlogSection />
      <FaqSection />
      <Footer />
      <FloatingWidgets />
      <HomeScripts />
    </>
  );
}
