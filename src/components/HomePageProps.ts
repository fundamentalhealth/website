export interface TestimonalStatement {
    statement: string;
    attribute: string;
}

export interface Testimonials {
    title: string;
    details: TestimonalStatement[]
}

export interface WebsiteProps {
    intro: Main;
    provider: Main;
    services: Services;
    testimonials: Testimonials;
    contactInfo: ContactInfo;
}

export interface Main {
    title: string;
    statement: string;
}
export interface Services {
    title: string;
    servicesOffered: string[];
    insuranceInformation: string[];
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
    mapUrl: string;
    openMapUrl: string;
}