import HeroSection from "../sections/HeroSection";
import FeaturesSection from "../sections/FeaturesSection";
import MembershipSection from "../sections/MembershipSection";
import ClassesSection from "../sections/ClassesSection";
import TrainersSection from "../sections/TrainersSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import DiscountSection from "../sections/DiscountSection";

const HomePage = () => {
  return (
    <div className="bg-slate-950 text-gray-200">
      <HeroSection />
      <FeaturesSection />
      <MembershipSection />
      <ClassesSection />
      <TrainersSection />
      <TestimonialsSection />
      <DiscountSection />
    </div>
  );
};

export default HomePage;
