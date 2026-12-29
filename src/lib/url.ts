/** Внутренняя ссылка с учётом BASE_PATH. */
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
export const workUrl = (id: string) => url(`/raboty/${id}/`);
export const kitUrl = (id: string) => url(`/nabory/${id}/`);
