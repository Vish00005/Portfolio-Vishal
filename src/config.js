// Contact form settings. Set these in .env.local (see .env.example).
// If CONTACT_ENDPOINT is empty, the form opens the visitor's email app instead.
export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '';
export const MAIL_TO = import.meta.env.VITE_MAIL_TO || 'your-email@example.com';
