import ContactCTA from "../../../components/common/ContactCTA/ContactCTA";
import AboutCEO from "../../../components/user/blog/aboutCEO/AboutCEO";
import ArticlesGrid from "../../../components/user/blog/articles/ArticlesGrid";
import EventSpotlightSwiper from "../../../components/user/blog/events/Events";
import HeroBlog from "../../../components/user/blog/hero/HeroBlog";

function Blog() {
  return (
    <div>
      <HeroBlog />
      <AboutCEO />
      <ArticlesGrid />
      <ContactCTA />
      <EventSpotlightSwiper />
    </div>
  );
}

export default Blog;
