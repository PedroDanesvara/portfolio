export type Next_Page_Url = string;
// UrlObject;
// | __next_route_internal_types__.StaticRoutes
// | __next_route_internal_types__.DynamicRoutes;

export type Variant =
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'danger'
    | 'info'
    | 'light'
    | 'dark'
    | 'link'
    | 'no-color';

export interface IProjectImage {
    src: string;
    alt: string;
    width: number;
    height: number;
}

export interface IProject {
    title: string;
    year: number;
    displayDate?: string;
    description: string;
    role: string;
    techStack: string[];
    thumbnail?: string;
    thumbnailAlt?: string;
    longThumbnail?: string;
    images: IProjectImage[];
    slug: string;
    liveUrl?: string;
    sourceCode?: string;
    contributors?: string[];
}

export interface ISkill {
    name: string;
    icon?: string;
    glyph?:
        | 'braces'
        | 'boxes'
        | 'database'
        | 'blocks'
        | 'workflow'
        | 'test-tube'
        | 'flask'
        | 'credit-card';
}

export interface IExperienceRole {
    title: string;
    duration: string;
    summary?: string;
    bullets: string[];
    tech: string[];
    link?: {
        label: string;
        url: string;
    };
}

export interface IExperience {
    company: string;
    employmentType?: string;
    location: string;
    workMode: string;
    roles: IExperienceRole[];
}

export interface IEducation {
    school: string;
    degree: string;
    duration: string;
}

export interface ICertificationModule {
    name: string;
    date: string;
    skills?: string[];
}

export interface ICertification {
    provider: string;
    course: string;
    modules: ICertificationModule[];
}
