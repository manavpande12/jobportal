export type CompanyStatus = "PENDING" | "ACTIVE" | "REJECTED" | "SUSPENDED";
export type RecruiterStatus = "NONE" | "ON_HOLD" | "ACTIVE";

export type UpdateCompanyRequest = {
    name?: string;
    headline?: string;
    industry?: string;
    domain?: string;
    companySize?: number;
    foundedYear?: number;
}

export type CreateCompanyRequest = {
    name: string;
    headline: string;
    industry: string;
    domain: string;
    companySize: number;
    foundedYear: number;
}

export type CompanyResponse = {
    id: string;
    name: string;
    slug: string;
    headline: string;
    industry: string;
    domain: string;
    companySize: number;
    foundedYear: number;
    status: CompanyStatus;
    recruiterStatus?: RecruiterStatus | null;
    companyAdmin: boolean;
    createdAt: string;
    updatedAt: string;
}

export type CompanyRecruiterResponse = {
    userId: string;
    firstName: string;
    lastName: string;
    email: string;
    profilePictureUrl?: string | null;
    designation: string | null;
    status: RecruiterStatus;
    companyAdmin: boolean;
}

export type CompanyPublicResponse = {
    id: string;
    name: string;
    slug: string;
    headline: string;
    industry: string;
    domain: string;
    companySize: number;
    foundedYear: number;
    status: CompanyStatus;
    createdAt: string;
}
