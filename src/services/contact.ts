import { site } from "@/data/site";

export type ProjectRequest = { name:string; email:string; service:string; description:string; company?:string; budget?:string; timeline?:string };

export async function submitProjectRequest(request: ProjectRequest): Promise<{ok:boolean; mailtoUrl:string}> {
  const subject = `Project enquiry from ${request.name}`;
  const body = [
    `Name: ${request.name}`,
    `Email: ${request.email}`,
    `Company: ${request.company || "Not provided"}`,
    `Service: ${request.service}`,
    `Budget: ${request.budget || "Not provided"}`,
    "",
    "Project description:",
    request.description,
  ].join("\n");

  const mailtoUrl = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { ok: true, mailtoUrl };
}

