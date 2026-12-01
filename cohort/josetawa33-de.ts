
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  github?: string;
}

const member: CohortMember = {
  name: "Joseph Tawa Samuel",
  location: "Kakuma, Kenya",
  goals: [
    "Become a professional full-stack software developer",
    "Master JavaScript and TypeScript",
    "Learn React, Node.js, and database management",
    "Build useful software solutions for my community",
    "Collaborate with other developers and grow professionally"
  ],
  github: "josetawa33-de"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, and I am from ${member.location}. My goals are to ${member.goals.join(", ")}. I am excited to join this Full Stack Software Engineering cohort, learn from others, collaborate, and build impactful software solutions.`;
}

console.log(introduce(member));
