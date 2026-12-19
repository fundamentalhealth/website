### Local development

Local development uses Yarn rather than Docker. See [the README](README.md)
for setup and validation instructions.

### Runtime configuration

Set these environment variables when starting the container:

- `REACT_APP_CONTACT_FORM_ENABLED`: `true` (default) or `false`. Set to `false`
  to hide the message form while keeping the address, phone, and map.
- `REACT_APP_RECAPTCHA_KEY`: nonempty reCAPTCHA site key when the form is enabled;
  not required when it is disabled.
- `REACT_APP_SITE_VERIFICATION`: optional site-verification value.
- `REACT_APP_GTM_ID`: optional Google Tag Manager ID.
- `REACT_APP_API_URL`: optional API base URL; leave empty for a same-origin API
  or when the form is disabled.

The startup script generates `data/vars.json` from these values before Nginx
starts and serves it with `Cache-Control: no-store`. Values are public to
browsers; do not put secrets in them. The same image can be used in every
environment.

To test the configuration generator without Docker, install `jq` and run
`sh tests/entrypoint.test.sh`.

### Publishing images

CI runs the application and runtime-configuration tests and builds the app.
Successful pushes to this repository publish one image to
`ghcr.io/fundamentalhealth/fundamental-health-ui`, tagged with the full commit
SHA. Pull requests run checks without publishing.

The workflow records the image digest in the job output and run summary.
The infrastructure repository can pin that digest or the commit-SHA tag when
deploying. Publishing does not deploy the image. Existing server containers are
not automatically updated.

Publishing uses GitHub's built-in token. The GHCR package must grant this
repository's Actions workflow write access; an existing package may need to be
linked or granted access in its package settings. Check the Actions run for
the pushed commit before selecting its image: both checks and publishing must
succeed. Before removing old deployment credentials, verify that the default
branch and any other active workflows no longer need them.

The remaining `compose.prod.yaml` and `compose.test.yaml` files are legacy
deployment references. They are no longer used by CI and reference `latest`;
do not use them to select a release.

### References
* [Docker's Node.js guide](https://docs.docker.com/language/nodejs/)