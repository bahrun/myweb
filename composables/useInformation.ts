interface SiteInfo {
    name: string;
    address: string;
    email: string;
    phone: string;
    logo: {
        url: string;
    };
    banner: {
        url: string;
        formats: {
            medium: {
                url: string;
            };
        };
    };
    registration: {
        url: string;
        url2: string;
        label: string;
        description: string;
    };
    socials: [
        {
            text: string;
            dest: string;
            icon: string;
        }
    ];
    majors: [
        {
            name: string;
            slug: string;
        }
    ];
}

export default function useInformation() {
    return useState<SiteInfo>('information');
}
