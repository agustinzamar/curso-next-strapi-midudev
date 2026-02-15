export interface StrapiUser {
    id: number;
    documentId: string;
    username: string;
    email: string;
    confirmed: boolean;
    blocked: boolean;
}

export interface AuthResponse {
    jwt?: string;
    user?: StrapiUser;
    error?: StrapiError;
}

export interface StrapiError {
    status: number;
    message: string;
    name: string;
    details?: object
}

export interface StrapiMeta {
    pagination?: {
        page: number;
        pageSize: number;
        pageCount: number;
        total: number;
    };
}

export interface StrapiResponse<T = unknown> {
    data: T;
    meta?: StrapiMeta;
}

export interface HeroSectionData {
    heading: string;
    subHeading: string;
    banner: {
        url: string;
        alternativeText: string;
        caption: string;
    };
    cta: {
        href: string;
        label: string;
        isExternal: boolean;
    };
}

export interface HomePageData {
    title: string;
    description: string;
    sections: [
        HeroSectionData,
    ];
}