export type ValidationErrors<T> = {
    [key in keyof T]: string | number | boolean;
};

export const fileTypes = {
    image: ['.jpg', '.jpeg', '.png', '.gif', '.webp', 'image/jpg', 'image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    video: ['.mp4', '.avi', '.mov', '.mkv', 'video/mp4', 'video/avi', 'video/mov', 'video/mkv']
};