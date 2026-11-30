export const site = {
  name: "Akbar Hazura Neldi",
  email: "akbarhazura@gmail.com",
  location: "Bekasi, Indonesia",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  cv: "/Akbar-Hazura-Neldi-CV.pdf",
  socials: {
    github: "https://github.com/abazer27",
    linkedin: "https://www.linkedin.com/in/akbarhazura",
    email: "mailto:akbarhazura@gmail.com",
  },
} as const;
