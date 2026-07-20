export type Lang = 'en' | 'ar';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
  liveLink?: string;
  githubLink?: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number; info?: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  major: string;
  period: string;
  courseworkLabel: string;
  coursework: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

export interface Translations {
  navHome: string;
  navAbout: string;
  navSkills: string;
  navDashboard: string;
  navProjects: string;
  navEducation: string;
  navContact: string;
  langToggleLabel: string;
  themeToggleDark: string;
  themeToggleLight: string;
  
  heroGreeting: string;
  heroName: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaContact: string;
  heroCtaViewWork: string;
  heroStatsAnalyses: string;
  heroStatsCampaigns: string;
  heroStatsInterfaces: string;

  aboutHeading: string;
  aboutText: string;
  aboutHighlightsTitle: string;
  aboutHighlight1: string;
  aboutHighlight2: string;
  aboutHighlight3: string;
  aboutContactCardTitle: string;
  aboutEmail: string;
  aboutPhone: string;
  aboutLocation: string;
  aboutDownloadCv: string;

  skillsHeading: string;
  skillsSubheading: string;
  skillsDataTitle: string;
  skillsDevTitle: string;
  skillsMarketingTitle: string;
  skillsSoftTitle: string;

  dashboardTitle: string;
  dashboardSubheading: string;
  dashboardSpend: string;
  dashboardImpressions: string;
  dashboardClicks: string;
  dashboardConversions: string;
  dashboardRevenue: string;
  dashboardMetricsTitle: string;
  dashboardChartTitle: string;
  dashboardCalculate: string;
  dashboardReset: string;
  dashboardFormulaCtr: string;
  dashboardFormulaCpc: string;
  dashboardFormulaRoi: string;
  dashboardInteractiveAlert: string;

  projectsHeading: string;
  projectsSubheading: string;
  projectTabAll: string;
  projectTabData: string;
  projectTabDev: string;
  projectTabMarketing: string;
  projectInteractiveDemoBtn: string;
  projectCloseDemoBtn: string;
  projectMockDataCleanTitle: string;
  projectRawDataLabel: string;
  projectCleanDataLabel: string;
  projectCleanBtn: string;
  projectResetBtn: string;

  educationHeading: string;
  educationSubheading: string;

  contactHeading: string;
  contactSubheading: string;
  contactNameLabel: string;
  contactEmailLabel: string;
  contactSubjectLabel: string;
  contactMessageLabel: string;
  contactSubmitBtn: string;
  contactSuccessMsg: string;
  contactInboxTitle: string;
  contactInboxEmpty: string;
  contactInboxDelete: string;
  contactInboxPrivacyNote: string;
  
  footerCopyright: string;
  footerRights: string;
}
