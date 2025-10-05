import React from "react";
import { useParams } from "react-router-dom";
import { useFetchShowProject } from "../../../hooks/project/useProject";
import Container from "../../../components/common/Container";
import MainText from "../../../components/common/mainText/MainText";
import ProjectDetailsGallery from "../../../components/user/detailsProject/projectDetailsGallery/projectDetailsGallery";
import ProjectDescription from "../../../components/user/detailsProject/projectDescription/ProjectDescription";
import Hero from "../../../components/user/detailsProject/hero/Hero";
import Recomnded from "../../../components/user/detailsProject/recomnded/Recomnded";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop";

export default function DetailsProject() {
  const { id } = useParams();
  const projectId = Number(id);
  const { data, isLoading, isError } = useFetchShowProject(projectId);

  console.log(data);

  if (isLoading) {
    return (
      <Container>
        <div className="mt-22">
          <MainText name="Project Details" />
          <div className="h-64 md:h-80 rounded-2xl bg-gray-800/30 animate-pulse" />
        </div>
      </Container>
    );
  }

  if (isError || !data) {
    return (
      <Container>
        <div className="mt-22">
          <MainText name="Project Details" />
          <p className="text-center text-red-400 mt-6">
            تعذّر جلب تفاصيل المشروع.
          </p>
        </div>
      </Container>
    );
  }

  const project = data.project;
  const exterior = project.images?.exterior?.map((i) => i.url) ?? [];
  const interior = project.images?.interior?.map((i) => i.url) ?? [];
  if (exterior.length === 0 && project.mainImage)
    exterior.push(project.mainImage);

  return (
    <div className="text-white ">
      <Container>
        {/* <MainText name={project.name} /> */}

        <Hero mainImage={project.mainImage} title={project?.name} />

        <ProjectDescription
          main={project.main_description}
          second={project.second_description}
          third={project.third_description}
          location={project.location}
          date={project.date}
        />

        <ProjectDetailsGallery
          exteriorImages={exterior.length ? exterior : [FALLBACK_IMG]}
          interiorImages={interior.length ? interior : [FALLBACK_IMG]}
          details={project.details}
          contractor={project.contractor}
          location={project.location}
          date={project.date}
          categoryName={project.category_name}
        />

        <Recomnded items={data.recommended} />

        {/* الموصى بها */}
        {/* <RecommendedGrid items={data.recommended} /> */}
      </Container>
    </div>
  );
}
