import type { entries } from "./db/schema";

export type ProjectTag = {
  name: string;
  color?: string;
};

export type Project = {
  slug: string;
  slugAliases: string[];
  name: string;
  description: string | string[];
  shortDescription: string;
  tags: ProjectTag[];
  year: string;
  endYear?: string;
  images?: string[];
  link?: string;
  linkName?: string;
  hidePreview?: boolean;
  githubLink?: string;
  extraLinks?: {
    name: string;
    link: string;
    type: "link" | "github";
  }[];
  featureInHome?: boolean;
  displayInCv?: boolean;
  connectedProjectSlugs?: string[];
};

export type GuestbookEntry = typeof entries.$inferSelect;
export type GuestbookEntryWithoutIp = Omit<GuestbookEntry, "ip">;

// CV

type DateString = `${number}${number}${number}${number}-${number}${number}-${number}${number}`;

export type CVMetadata = {
  title: {
    en: string;
    sv: string;
  };
  description: {
    en: string;
    sv: string;
  };
};

export type CVLocale = "en" | "sv";

export type CVProfileSection = {
  name: string;
  avatar?: string;
  tagline: {
    en: string;
    sv: string;
  };
  title: string;
  url?: {
    href: string;
    text: string;
  };
  location?: {
    href: string;
    text: {
      en: string;
      sv: string;
    };
    timezone?: `${string}/${string}`;
  };
  iconLinks?: {
    icon: JSX.Element;
    href: string;
    text: string;
  }[];
  /** Whether to render a print button last in the iconLinks array. */
  showPrintButton?: boolean;
};

export type CVIcon = "envelope" | "github" | "linkedin";

export type CVAboutSection = {
  sectionTitle: {
    en: string;
    sv: string;
  };
  sectionTitleUrl?: string;
  sectionDescription: {
    en: string[];
    sv: string[];
  };
};

export type CVEmploymentSection = {
  sectionTitle: {
    en: string;
    sv: string;
  };
  sectionTitleUrl?: string;
  sectionDescription?: {
    en: string[];
    sv: string[];
  };
  history: {
    company: string;
    companyUrl: string;
    logo?: string;
    /** Description of the whole stint at the company, shown below the role(s) */
    description: {
      en: string[];
      sv: string[];
    };
    /** Roles held at the company, newest first. The company's date range is derived from these. */
    roles: CVEmploymentRole[];
  }[];
};

export type CVEmploymentRole = {
  title: string;
  start: DateString;
  end?: DateString;
  /** Optional role-specific description, shown under the role in the timeline */
  description?: {
    en: string[];
    sv: string[];
  };
};

export type CVEducationSection = {
  sectionTitle: {
    en: string;
    sv: string;
  };
  sectionTitleUrl?: string;
  sectionDescription?: {
    en: string[];
    sv: string[];
  };
  history: {
    school: string;
    schoolUrl: string;
    description: {
      en: string[];
      sv: string[];
    };
    start: DateString;
    end?: DateString;
  }[];
};

export type CVProjectsSection = {
  sectionTitle: {
    en: string;
    sv: string;
  };
  sectionTitleUrl?: string;
  sectionDescription?: {
    en: string[];
    sv: string[];
  };
  browseAllText: {
    en: string;
    sv: string;
  };
  projects: Project[];
};
