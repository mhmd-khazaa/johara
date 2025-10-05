import AboutSecond from "../../../components/user/about/AboutSecond/AboutSecond";
import HeroAbout from "../../../components/user/about/HeroSection/HeroSection";
import OurTeam from "../../../components/user/about/OurTeam/OurTeam";
import OurServices from "../../../components/user/about/OurServices/OurServices";
import ContactCTA from "../../../components/common/ContactCTA/ContactCTA";

function About() {
  return (
    <div>
      <HeroAbout />
      <AboutSecond />
      <OurTeam />
      <OurServices />
      <ContactCTA />
    </div>
  );
}

export default About;
