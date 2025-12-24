import { createPrismicClient } from "@/lib/prismic";
import * as prismic from "@prismicio/client";
import HomeClient from "./HomeClient";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const client = createPrismicClient();
  const page = await client.getSingle("homepage").catch(() => null);

  return {
    title: prismic.isFilled.richText(page?.data.headline) ? (page.data.headline[0] as any).text : "Creative Developer Portfolio",
    description: prismic.isFilled.richText(page?.data.subheadline) ? (page.data.subheadline[0] as any).text : "A 3D immersive portfolio.",
  };
}

export default async function Home() {
  const client = createPrismicClient();

  const [homepage, projects, experiences, skills, education] = await Promise.all([
    client.getSingle("homepage").catch(() => null),
    client.getAllByType("project").catch(() => []),
    client.getAllByType("experience", { orderings: { field: "document.first_publication_date", direction: "desc" } }).catch(() => []),
    client.getAllByType("skill").catch(() => []),
    client.getAllByType("education" as any, { orderings: { field: "document.first_publication_date", direction: "desc" } }).catch(() => []),
  ]);

  // Sort projects by display_order (lower number = appears first)
  const sortedProjects = projects.sort((a, b) => {
    const orderA = (a.data as any).display_order ?? 999;
    const orderB = (b.data as any).display_order ?? 999;
    return orderA - orderB;
  });

  return (
    <HomeClient
      homepage={homepage}
      projects={sortedProjects}
      experiences={experiences}
      skills={skills}
      education={education}
    />
  );
}
