const photos = "/images/team";

export type CvSection = { heading: string; items: string[] };

export type Attorney = {
  slug: string;
  name: string;
  title: string;
  photo: string;
  summary: string;
  bio: string[];
  cv: CvSection[];
  email: string;
  directDial: string;
  linkedin?: string;
  highlights: string[];
};

export const team: Attorney[] = [
  {
    slug: "danial-j-hebert",
    name: "Danial J. Hébert",
    title: "President & Founding Shareholder",
    photo: `${photos}/danial-j-hebert.jpg`,
    summary:
      "Founding Shareholder and President of the firm, a founding member of the NWCDN, and a Fellow of the College of Workers' Compensation Lawyers.",
    highlights: ["Founding member, NWCDN", "Fellow, College of Workers' Compensation Lawyers", "Martindale-Hubbell AV rated"],
    bio: [
      "Mr. Hébert is a founding Shareholder of Charfoos Reiter Hébert, PC and is its current President. He has limited his practice for the past 23 years to the defense of employers in workers' compensation matters.",
      "Danial is a member of the Michigan Bar Association, where he has served on the Executive Committee of the Workers' Compensation Section since 2018, and the American Bar Association. He is also on the Workers' Compensation Committees of both the Labor and Employment Law Section and the Tort Trial and Insurance Practice Section.",
      "He is a founding member of the National Workers' Compensation Defense Network (NWCDN) and has acted as the Chair of the Program Advisory Committee. Danial lectures frequently for the American Bar Association and NWCDN, as well as various other organizations. His “Lunch and Learn” series for clients in Michigan, Ohio, Illinois, Indiana, Iowa, and several other states has been in continuous demand (as well as a lot of fun) over the last several years.",
      "He is honored with an induction as a Fellow in the College of Workers' Compensation Lawyers — one of the youngest attorneys honored with this fellowship — and maintains the top peer review rating of “AV” granted by Martindale-Hubbell. He is an active member of the Michigan Self-Insurers' Association and the Michigan Public Risk Management Association, and a proud member of the Michigan State University Alumni Association.",
    ],
    cv: [
      {
        heading: "Education",
        items: [
          "Michigan State University — B.S., 1987",
          "Thomas M. Cooley Law School — J.D., 1990",
        ],
      },
      {
        heading: "Admitted to Bar",
        items: [
          "Michigan — 1991",
        ],
      },
      {
        heading: "Area of Practice",
        items: [
          "Workers' Compensation — Employer",
        ],
      },
      {
        heading: "Publications",
        items: [
          "Michigan Workers' Compensation Desk Manual — 1996 to current edition",
        ],
      },
      {
        heading: "Professional Activities",
        items: [
          "Founding Member — National Workers' Compensation Defense Network",
          "Chairman — NWCDN Program Advisory Committee",
          "Michigan Bar Association — Executive Committee of the Workers' Compensation Section, 2018 to present",
          "American Bar Association — Labor and Employment Law Section",
          "American Bar Association — Tort Trial and Insurance Practice Section",
        ],
      },
      {
        heading: "Lecturer",
        items: [
          "Council on Education and Management",
          "North Oakland Medical Centers “EmployMED,” March 1999",
          "Lorman Educational Services",
          "Various in-house client seminars",
          "Michigan in Chicago Workers' Compensation Lecture Series",
          "Michigan Auto Dealers Self-Insured Fund",
          "Michigan Self-Insurers' Association",
          "Michigan Public Risk Management Association (MPRMA)",
          "ABA Labor and Employment Law Section — National Institute on ADA, 1997–1998",
          "Michigan Tooling Association",
          "National Association of Hospital Risk Managers",
          "“Workers' Compensation Update Series”",
          "ABA Workers' Compensation Committee — Mid-Winter meetings, 2005/2006, 2007/2008, 2009, 2010, 2015",
        ],
      },
    ],
    email: "Danial.Hebert@crh-law.com",
    directDial: "248-406-0042",
  },
  {
    slug: "james-j-ranta",
    name: "James J. Ranta",
    title: "Attorney",
    photo: `${photos}/james-j-ranta.jpg`,
    summary:
      "Co-author of the firm's Workers' Compensation Desk Reference and author of the Michigan section of the LexisNexis Larson Series. Argued Smitter v Thornapple Township before the Michigan Supreme Court.",
    highlights: ["J.D. cum laude, MSU College of Law", "Co-author, CRH Desk Reference", "Michigan Supreme Court advocate"],
    bio: [
      "James J. Ranta focuses his practice on workers' compensation defense for employers. Before joining the firm, he served as a Law Clerk with the Workers' Compensation Division of the Michigan Department of Attorney General from 2004 through 2006.",
      "He co-authored the Charfoos Reiter Hébert, PC Workers' Compensation Desk Reference — an extensive overview of the Michigan Workers' Disability Compensation Act for claims adjusters and self-insured employers — and authored the Michigan section of the LexisNexis Larson Series Workers' Compensation Emerging Issues Analysis from 2013 to 2021. He is also a member of Larson's Advisory Board.",
    ],
    cv: [
      {
        heading: "Education",
        items: [
          "Grand Valley State University — B.A., 2003",
          "Michigan State University College of Law — J.D. (Cum Laude), 2006",
        ],
      },
      { heading: "Bar Admissions", items: ["Michigan — 2006"] },
      { heading: "Areas of Practice", items: ["Workers' Compensation — Employer"] },
      {
        heading: "Professional Activities & Publications",
        items: [
          "Law Clerk — Michigan Department of Attorney General, Workers' Compensation Division, June 2004 through May 2006",
          "Co-Author — Charfoos Reiter Hébert, PC Workers' Compensation Desk Reference — an extensive overview of the Michigan Workers' Disability Compensation Act for claims adjusters and self-insured employers (last comprehensively updated 2018)",
          "Author — Michigan Section of LexisNexis Larson Series Workers' Compensation Emerging Issues Analysis, 2013–2021 Editions",
          "Member — Larson's Advisory Board",
          "Author — “Measuring the Adequacy of Workers' Compensation Benefits in Michigan, 2004–2008” (article reviewing the statistical study), 2017",
          "National Workers' Compensation Defense Network",
          "Member — Michigan Self-Insurers' Association",
          "Member — Michigan Public Risk Management Association",
          "Co-presenter — “Just Call Me Friend: Social Media Content in Claims Handling,” Michigan Self-Insurers' Association Spring 2013 Conference, Traverse City",
        ],
      },
      {
        heading: "Bar Association Memberships",
        items: [
          "State Bar of Michigan — Workers' Compensation Law Section",
          "American Bar Association — Workers' Compensation Committee of both the Tort Trial & Insurance Practice Section and the Labor and Employment Law Section; Young Lawyers' Division",
        ],
      },
      {
        heading: "Published Decisions of Significance",
        items: [
          "Smitter v Thornapple Township of Barry County / Second Injury Fund, 494 Mich 121 (2013) — benefit coordination under the WDCA and its effect on Second Injury Fund liability (Dual Employment Provision). Argued before the Michigan Supreme Court on January 9, 2013. Mr. Ranta represented Defendant-Appellee Thornapple Township on appeal through the Court's disposition.",
        ],
      },
    ],
    email: "James.Ranta@crh-law.com",
    directDial: "248-406-0065",
    linkedin: "https://www.linkedin.com/in/james-ranta-5360641a/",
  },
  {
    slug: "denise-l-clemmons",
    name: "Denise L. Clemmons",
    title: "Attorney",
    photo: `${photos}/denise-l-clemmons.jpg`,
    summary:
      "Experienced trial and appellate attorney admitted to the Michigan bar in 1989, including years on the plaintiff side that give her insight into how claimants' counsel operate.",
    highlights: ["Admitted in Michigan, 1989", "Special Assistant Attorney General", "Trial & appellate experience"],
    bio: [
      "Ms. Clemmons is an experienced trial and appellate attorney. She has been with Charfoos Reiter Hébert, PC for over five years, with prior workers' compensation defense experience at another prominent Metro Detroit defense firm for many years. She has been a member of the Michigan bar since 1989.",
      "Before joining the defense bar 25 years ago, Denise tried workers' compensation cases on behalf of injured employees, so she has real insight into how the plaintiff bar operates.",
      "Denise is a member of the Michigan Bar Association Workers' Compensation Law Section, the American Bar Association, and the Michigan Self-Insurers' Association. She has been appointed to several committees, including vocational rehabilitation and minority training, and serves as a Special Assistant Attorney General.",
      "She frequently lectures on workers' compensation issues and has been involved in litigation involving complicated legal questions, including catastrophic claims and unusual legal issues.",
    ],
    cv: [
      {
        heading: "Education",
        items: [
          "Madonna University — B.S. (Cum Laude), 1986",
          "University of Detroit Law School — J.D., 1989",
        ],
      },
      {
        heading: "Admitted to Bar",
        items: [
          "Michigan — 1989",
          "U.S. District Court, Eastern District of Michigan — 1989",
        ],
      },
      {
        heading: "Areas of Practice",
        items: [
          "Workers' Compensation — Employer",
        ],
      },
      {
        heading: "Professional Activities",
        items: [
          "National Workers' Compensation Defense Network",
        ],
      },
      {
        heading: "Appointments",
        items: [
          "Michigan Vocational Rehabilitation Task Force",
        ],
      },
      {
        heading: "Publications",
        items: [
          "Charfoos Reiter Hébert — Michigan Adjusters' Handbook and Manual",
        ],
      },
      {
        heading: "Bar Association Memberships",
        items: [
          "State Bar of Michigan",
          "Workers' Compensation Law Section",
          "Asian-American Bar Association",
          "American Bar Association",
          "Oakland County Bar Association",
        ],
      },
      {
        heading: "Memberships",
        items: [
          "Michigan Public Risk Management Association (MPRMA)",
          "Michigan Self-Insurers' Association",
          "Michigan Vocational Rehabilitation Task Force (2006)",
          "National Workers' Compensation Defense Network",
        ],
      },
    ],
    email: "Denise.Clemmons@crh-law.com",
    directDial: "248-406-0050",
  },
];

export const getAttorney = (slug: string) => team.find((a) => a.slug === slug);
