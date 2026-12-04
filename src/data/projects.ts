export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  status?: string;
}

export const projects: Project[] = [
  {
    id: "vulnmart",
    title: "VulnMart",
    status: "in-progress",
    description:
      "VulnMart is an intentionally vulnerable e-commerce web application built as a training ground for web application security testing.",
    url: "https://github.com/nicholas-bekharry/VulnMart",
  },
  {
    id: "username-enumeration",
    title: "Username Enumeration via Response Timing",
    description:
      "Exploited response timing variations to identify valid credentials in the application's authentication mechanism.",
    url: "https://github.com/nicholas-bekharry/cybersecurity-writeups/blob/main/writeups/username-enumeration-response-timing-writeup.md",
  },
];
