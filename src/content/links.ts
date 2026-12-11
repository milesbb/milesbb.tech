const cvFileName = "CV-MilesBaileyBraendgaard.pdf";

// Served from public/ under its real name. Hosts that send their own
// Content-Disposition filename override the download attribute, so a hashed
// asset URL would leak into the saved file name.
export const cv = {
  url: `/${cvFileName}`,
  downloadName: cvFileName,
} as const;

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/milesbaileybraendgaard/",
  github: "https://github.com/milesbb",
  email: "mailto:milesbb101@gmail.com",
} as const;
