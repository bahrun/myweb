interface LinkItem {
    text: string;
    dest: string;
    icon: string;
    isButton: boolean;
}

interface Navigation {
    header: LinkItem[];
}

export default function useNavigation() {
    return useState<Navigation>('navigation');
}
