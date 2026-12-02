export interface Technology {
    name: string;
    icon?: string;
    isDivider?: boolean;
}

export interface ProfileImage {
    src: string;
    alt: string;
}

export interface SocialLinks {
    githubUrl: string;
    linkedinUrl: string;
    stackoverflowUrl: string;
}

export interface HomeContent {
    pageTitle: string;
    headline: string;
    profileImage: ProfileImage;
    technologies: Technology[];
    socialLinks: SocialLinks;
}

export interface ContactContent {
    title: string;
    closeAriaLabel: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successMessage: string;
    errorMessage: string;
}

export interface ContactFormData {
    name: string;
    email: string;
    phone?: string;
    msg: string;
    website_url?: string;
    recaptchaToken?: string;
}

export interface EmailResponse {
    success: boolean;
    message: string;
}
