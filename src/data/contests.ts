export type Subject = "Math" | "Physics" | "Biology" | "Chemistry" | "Test prep";

export interface Contest {
  id: string;
  name: string;
  subject: Subject;
  /** One line a student who has never heard of the contest can understand. */
  description: string;
}

export const contests: Contest[] = [
  { id: "amc8", name: "AMC 8", subject: "Math", description: "25 questions in 40 minutes, for grade 8 and below" },
  { id: "amc10", name: "AMC 10", subject: "Math", description: "25 questions in 75 minutes, for grade 10 and below" },
  { id: "amc12", name: "AMC 12", subject: "Math", description: "25 questions in 75 minutes, covering all of high school math" },
  { id: "aime", name: "AIME", subject: "Math", description: "15 integer answers in 3 hours, by invitation from the AMC" },
  { id: "uspho", name: "USAPhO", subject: "Physics", description: "USA Physics Olympiad free-response problems" },
  { id: "sciencebowl", name: "Science Bowl", subject: "Physics", description: "Fast buzzer questions across every science" },
  { id: "usabo", name: "USABO", subject: "Biology", description: "USA Biology Olympiad open and semifinal rounds" },
  { id: "sciencebee", name: "Science Bee", subject: "Biology", description: "International Science Bee buzzer rounds" },
  { id: "usnco", name: "USNCO", subject: "Chemistry", description: "USA National Chemistry Olympiad local and national exams" },
  { id: "apchem", name: "AP Chemistry", subject: "Chemistry", description: "Multiple choice and free response by unit" },
  { id: "sat", name: "SAT Math", subject: "Test prep", description: "Both math modules of the digital SAT" },
  { id: "apcalc", name: "AP Calculus", subject: "Test prep", description: "AB and BC, organized by unit" },
  { id: "apphysics", name: "AP Physics", subject: "Test prep", description: "Physics 1, 2 and C" },
  { id: "apbio", name: "AP Biology", subject: "Test prep", description: "All eight units with free-response practice" },
];

export const subjects: Subject[] = ["Math", "Physics", "Biology", "Chemistry", "Test prep"];

/** CSS custom property holding the fill colour for a subject. */
export const subjectFill: Record<Subject, string> = {
  Math: "var(--fill-math)",
  Physics: "var(--fill-physics)",
  Biology: "var(--fill-life)",
  Chemistry: "var(--fill-chem)",
  "Test prep": "var(--foreground)",
};

export const contestsBySubject = (subject: Subject) => contests.filter((c) => c.subject === subject);
export const getContest = (id: string) => contests.find((c) => c.id === id);
