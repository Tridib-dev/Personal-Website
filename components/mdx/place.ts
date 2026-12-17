export const PLACE = {
    center : "col-span-full lg:col-span-7 lg:col-start-3",
    left : "col-span-full lg:col-span-5 lg:col-start-1",
    right : "col-span-full lg:col-span-5 lg:col-start-8",
    wide : "col-span-full lg:col-span-10 lg:col-start-2",
} as const;

export type Place = keyof typeof PLACE;