export type Leader = {
  name: string;
  role: string;
  initials: string;
  bio: string;
  focus: string[];
  photo?: string;
  linkedinUrl?: string;
};

/** Named leadership shared for the About → Leadership page. */
export const leaders: Leader[] = [
  {
    name: "Divya Anandraj",
    role: "Founder & CEO",
    initials: "DA",
    bio: "Divya leads SDLT Solutions. She owns the company direction, client relationships, and the standard that every engagement starts with a named outcome and a delivery path the team can run.",
    focus: ["Company direction", "Client relationships", "Delivery standard"],
    photo: "/leadership/divya.jpg",
    linkedinUrl: "https://www.linkedin.com/in/divya-anandraj/",
  },
  {
    name: "Siva Sakthi Velan",
    role: "Co-Founder",
    initials: "SV",
    bio: "Siva leads technology and delivery architecture. He owns the engineering approach across AI & Data, Forward Deployed Engineering, and Cloud, and the handover that leaves a system the client team can operate.",
    focus: ["Technology", "Delivery architecture", "Handover"],
    photo: "/leadership/siva.jpg",
  },
  {
    name: "Kavitha",
    role: "CFO",
    initials: "K",
    bio: "Kavitha leads finance. She owns commercial clarity, engagement economics, and the discipline that keeps delivery scoped, owned, and sustainable.",
    focus: ["Finance", "Commercial clarity", "Engagement economics"],
  },
];
