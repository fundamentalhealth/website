#!/bin/sh
set -eu

root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
error_file=$(mktemp)
trap 'rm -f "$error_file"' EXIT

key='key with "quotes" and \ backslash'
api='https://example.test/a?literal=$value'
verification='first line
second line'
result=$(env -i PATH="$PATH" \
    REACT_APP_RECAPTCHA_KEY="$key" \
    REACT_APP_SITE_VERIFICATION="$verification" \
    REACT_APP_GTM_ID='tag $value' \
    REACT_APP_API_URL="$api" \
    sh "$root/entrypoint.sh")
printf '%s' "$result" | jq -e \
    --arg key "$key" \
    --arg api "$api" \
    --arg verification "$verification" \
    '.REACT_APP_RECAPTCHA_KEY == $key and
     .REACT_APP_SITE_VERIFICATION == $verification and
     .REACT_APP_GTM_ID == "tag $value" and
     .REACT_APP_API_URL == $api and
     .REACT_APP_CONTACT_FORM_ENABLED == true and
     (keys | length == 5)' >/dev/null

result=$(env -i PATH="$PATH" REACT_APP_RECAPTCHA_KEY=key sh "$root/entrypoint.sh")
printf '%s' "$result" | jq -e \
    '.REACT_APP_SITE_VERIFICATION == "" and
     .REACT_APP_GTM_ID == "" and
     .REACT_APP_API_URL == ""' >/dev/null

result=$(env -i PATH="$PATH" REACT_APP_CONTACT_FORM_ENABLED=false sh "$root/entrypoint.sh")
printf '%s' "$result" | jq -e \
    '.REACT_APP_CONTACT_FORM_ENABLED == false and
     .REACT_APP_RECAPTCHA_KEY == "" and
     .REACT_APP_API_URL == ""' >/dev/null

for flag in '' 'TRUE' 'yes'; do
    if env -i PATH="$PATH" REACT_APP_CONTACT_FORM_ENABLED="$flag" \
        sh "$root/entrypoint.sh" >"$error_file" 2>&1; then
        echo "Expected startup to fail for an invalid contact form flag" >&2
        exit 1
    fi
    grep -q 'REACT_APP_CONTACT_FORM_ENABLED' "$error_file"
done

for key in '' '   '; do
    if env -i PATH="$PATH" REACT_APP_RECAPTCHA_KEY="$key" \
        sh "$root/entrypoint.sh" >"$error_file" 2>&1; then
        echo "Expected startup to fail for a missing or blank reCAPTCHA key" >&2
        exit 1
    fi
    grep -q 'REACT_APP_RECAPTCHA_KEY' "$error_file"
done

if env -i PATH="$PATH" sh "$root/entrypoint.sh" >"$error_file" 2>&1; then
    echo "Expected startup to fail for an unset reCAPTCHA key" >&2
    exit 1
fi
grep -q 'REACT_APP_RECAPTCHA_KEY' "$error_file"

echo "Runtime configuration tests passed"
