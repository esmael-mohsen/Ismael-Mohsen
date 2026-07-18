import React from "react";
import { Metadata } from "next";
import { ProjectsCatalog } from "@/components/project/ProjectsCatalog";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected Flutter and software projects focused on clean architecture, smooth user experiences, and practical product flows.",
};

export default function ProjectsPage() {
  return <ProjectsCatalog />;
}
