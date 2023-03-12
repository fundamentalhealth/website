interface TestimonalStatement {
    statement: string;
    attribute: string;
}

export interface WebsiteProps {
    intro: Main;
    provider: ProviderInfo;
    services: string[];
    testimonials: TestimonalStatement[];
    contactInfo: ContactInfo;
}

export interface Main {
    welcomeMessage: string;
    introStatement: string;

}

export interface ProviderInfo {
    statement: string;
}

export interface ContactInfo {
    addressLineOne: string;
    addressLineTwo: string;
    city: string;
    state: string;
    zip: Number;
    phone: string;
    fax: string;
    companyFullName: string;
    companyShortName: string;
}