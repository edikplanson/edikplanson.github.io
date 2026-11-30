/** Anchor id of a project on the Projects page, from its media folder or name. */
export const projectId = (project: { name: string; media?: string }): string =>
  (project.media?.split("/").pop() ||
    project.name
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")) as string;
