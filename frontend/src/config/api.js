export const BACKEND_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://assignmentupskill-1weg.vercel.app';

export const FRONTEND_URL =
  import.meta.env.VITE_FRONTEND_URL || 'https://assignmentupskill.vercel.app';

export const apiUrl = (path) => `${BACKEND_URL}${path}`;
