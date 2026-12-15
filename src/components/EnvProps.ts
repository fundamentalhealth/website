export interface EnvironmentVariables
{
    REACT_APP_RECAPTCHA_KEY: string,
    REACT_APP_SITE_VERIFICATION: string,
    REACT_APP_GTM_ID: string,
    REACT_APP_API_URL: string,
    REACT_APP_CONTACT_FORM_ENABLED?: boolean
}

export const isEnvironmentVariables = (value: unknown): value is EnvironmentVariables => {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const config = value as Record<string, unknown>;
    if ((config.REACT_APP_CONTACT_FORM_ENABLED !== undefined &&
         typeof config.REACT_APP_CONTACT_FORM_ENABLED !== 'boolean') ||
        typeof config.REACT_APP_RECAPTCHA_KEY !== 'string' ||
        (config.REACT_APP_CONTACT_FORM_ENABLED !== false &&
         config.REACT_APP_RECAPTCHA_KEY.trim().length === 0) ||
        typeof config.REACT_APP_SITE_VERIFICATION !== 'string' ||
        typeof config.REACT_APP_GTM_ID !== 'string' ||
        typeof config.REACT_APP_API_URL !== 'string' ||
        config.REACT_APP_API_URL !== config.REACT_APP_API_URL.trim()) {
        return false;
    }

    try {
        const apiUrl = new URL(config.REACT_APP_API_URL, window.location.href);
        return (apiUrl.protocol === 'http:' || apiUrl.protocol === 'https:') &&
            !apiUrl.search && !apiUrl.hash;
    } catch {
        return false;
    }
};