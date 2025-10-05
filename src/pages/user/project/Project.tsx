import React from "react";
import HeroProject from "../../../components/user/project/Hero/Hero";
import FilteredProject from "../../../components/user/project/FilteredProject/FilteredProject";
import ContactCTA from "../../../components/common/ContactCTA/ContactCTA";
import ProjectGallery from "../../../components/user/project/ProjectGallery/ProjectGallery";

function Project() {
  return (
    <div>
      <HeroProject />
      <FilteredProject />
      <ProjectGallery />
      <ContactCTA />
    </div>
  );
}

export default Project;
