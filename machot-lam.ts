
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Machot Lam",
    location: "Kakuma, Kenya",
    goals: [
        "Learn TypeScript",
        "Improve my programming skills",
        "Become a software developer"
    ],
    githubUrl: "https://github.com/machot-lam"
};

console.log(member);

// Function to introduce a cohort member
function introduce(member: CohortMember): string {
    return `My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

// Print the introduction
console.log(introduce(member));
