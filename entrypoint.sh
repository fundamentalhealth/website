#!/bin/sh
set -eu

case "${REACT_APP_RECAPTCHA_KEY-}" in
    *[![:space:]]*) ;;
    *)
        echo "REACT_APP_RECAPTCHA_KEY must be set and nonempty" >&2
        exit 1
        ;;
esac

jq -n \
    --arg recaptcha "$REACT_APP_RECAPTCHA_KEY" \
    --arg verification "${REACT_APP_SITE_VERIFICATION-}" \
    --arg gtm "${REACT_APP_GTM_ID-}" \
    --arg api "${REACT_APP_API_URL-}" \
    '{
        REACT_APP_RECAPTCHA_KEY: $recaptcha,
        REACT_APP_SITE_VERIFICATION: $verification,
        REACT_APP_GTM_ID: $gtm,
        REACT_APP_API_URL: $api
    }'