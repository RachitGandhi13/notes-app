// Internship Program applications. There is no database table for this yet —
// the form posts straight to the client's own Google Apps Script Web App,
// which logs each submission as a row in a Google Sheet. That script is the
// system of record, not this app.

export const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbzuUM_xe_0PwJ3uAFafSABasc_84lvCmuoomi3-CRunlO-blEFq1AV9BlJRQl294gIP4A/exec";

// Internship tracks themselves moved to the InternshipTrack Prisma model —
// see getActiveInternshipTracks()/getInternshipTracks() in
// lib/internship-actions.ts. The static INTERNSHIP_TRACKS/
// INTERNSHIP_TRACK_OPTIONS/TRACK_COURSE_SLUGS that used to live here are gone;
// everything below is still plain content, not admin-editable data.

export interface RoadmapWeek {
  week: string;
  title: string;
  description: string;
}

export const INTERNSHIP_ROADMAP: RoadmapWeek[] = [
  {
    week: "Weeks 1–3",
    title: "Foundations & Environment Setup",
    description: "Concepts, tools, Git, Linux, cloud fundamentals, IAM & secure lab access.",
  },
  {
    week: "Weeks 4–7",
    title: "Core Technology Labs",
    description: "Hands-on AWS/DevOps/AI tools, configuration, troubleshooting & assessments.",
  },
  {
    week: "Weeks 8–12",
    title: "Real-World Project",
    description: "Build, test and document a project, manage it in Git with mentor reviews.",
  },
  {
    week: "Weeks 13–16",
    title: "Deployment, Evaluation & Career Readiness",
    description:
      "Deployment, demo, assessment, resume and interview prep, certificate eligibility.",
  },
];

// "Practical Cloud Lab Experience" is deliberately not listed publicly here — the client
// asked not to advertise lab-account provisioning. "Video Library Access" replaces it.
export const PROGRAM_BENEFITS = [
  "Hands-on Technical Training",
  "Industry-Relevant Projects",
  "Project Repository & Documentation",
  "Mentoring & Doubt-Clearing Sessions",
  "Internship Certificate",
  "Resume & Portfolio Development",
  "Interview Preparation",
  "Final Project Presentation",
  "Video Library Access",
];

export const PROGRAM_DELIVERABLES = [
  "Completed technical project",
  "Setup repository & docs",
  "Practical tool mastery",
  "Project presentation & assessment score",
  "Resume-ready project description",
  "CloudVidya Internship Certificate",
  "Clear certification roadmap",
];

export const DURATION_OPTIONS = ["1 Month", "2 Months", "3 Months", "6 Months"] as const;

export const YEAR_OF_STUDY_OPTIONS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Graduated",
] as const;

export interface InternshipApplication {
  fullName: string;
  email: string;
  phone: string;
  usn: string;
  college: string;
  branch: string;
  yearOfStudy: string;
  internshipTrack: string;
  preferredDuration: string;
  preferredStartDate: string;
  linkedIn: string;
  resumeLink: string;
}

export const EMPTY_APPLICATION: InternshipApplication = {
  fullName: "",
  email: "",
  phone: "",
  usn: "",
  college: "",
  branch: "",
  yearOfStudy: "",
  internshipTrack: "",
  preferredDuration: "",
  preferredStartDate: "",
  linkedIn: "",
  resumeLink: "",
};

/** Shared by the certificate component, the profile page and the public verify page. */
export function formatCertificateDate(date: Date): string {
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
}
