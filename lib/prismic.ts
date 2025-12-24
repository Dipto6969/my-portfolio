import { createClient, type ClientConfig } from "@prismicio/client";

export const repositoryName = "My-Official-Portfolio"; // Updated with your repository name

const routes: ClientConfig["routes"] = [
  // Examples:
  // { type: "homepage", path: "/" },
  // { type: "page", path: "/:uid" },
];

export const createPrismicClient = (config: ClientConfig = {}) => {
  const client = createClient(repositoryName, {
    routes,
    ...config,
  });

  return client;
};
