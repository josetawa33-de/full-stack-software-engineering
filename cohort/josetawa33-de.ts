
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Joseph Tawa Samuel",
  location: "Kakuma, Kenya",
  goals: [
    "become a professional full-stack software developer",
    "master JavaScript and TypeScript",
    "learn React, Node.js, and database management",
    "build useful software solutions for my community",
    "collaborate with other developers and grow professionally"
  ],
  githubUrl: "https://github.com/josetawa33-de"
};

function introduce(member: CohortMember): string {
  return `${member.name} is from ${member.location} and aims to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
