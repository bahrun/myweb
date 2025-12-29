interface ImageFormat {
    url: string;
}

interface Image {
    url: string;
    formats: {
        thumbnail?: ImageFormat;
        small?: ImageFormat;
        medium?: ImageFormat;
        large?: ImageFormat;
    };
}

export function useImage(target: Image, size?: 'small' | 'medium' | 'large' | 'thumbnail') {
    if (!size) return target.url;
    return target.formats[size]?.url;
}
