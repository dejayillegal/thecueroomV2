// This is a simple, client-side check. 
// For production security, you should use server-side validation or Firebase security rules.

const ADMIN_EMAILS = [
    'admin@thecueroom.ai',
];

export const isAdmin = (email: string | null | undefined): boolean => {
    if (!email) {
        return false;
    }
    return ADMIN_EMAILS.includes(email);
};
