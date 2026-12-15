#!/bin/sh
set -eu

contact_form_enabled=${REACT_APP_CONTACT_FORM_ENABLED-true}
case "$contact_form_enabled" in
    true|false) ;;
    *)
        echo "REACT_APP_CONTACT_FORM_ENABLED must be true or false" >&2
        exit 1
        ;;
esac

if [ "$contact_form_enabled" = true ]; then
    case "${REACT_APP_RECAPTCHA_KEY-}" in
        *[![:space:]]*) ;;
        *)
            echo "REACT_APP_RECAPTCHA_KEY must be set and nonempty when the contact form is enabled" >&2
            exit 1
            ;;
    esac
fi

jq -n \
    --arg recaptcha "${REACT_APP_RECAPTCHA_KEY-}" \
    --arg verification "${REACT_APP_SITE_VERIFICATION-}" \
    --arg gtm "${REACT_APP_GTM_ID-}" \
    --arg api "${REACT_APP_API_URL-}" \
    --argjson contact_form_enabled "$contact_form_enabled" \
    '{
        REACT_APP_RECAPTCHA_KEY: $recaptcha,
        REACT_APP_SITE_VERIFICATION: $verification,
        REACT_APP_GTM_ID: $gtm,
        REACT_APP_API_URL: $api,
        REACT_APP_CONTACT_FORM_ENABLED: $contact_form_enabled
    }'