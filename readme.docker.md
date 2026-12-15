### Local development

Local development uses Yarn rather than Docker. See [the README](README.md)
for setup and validation instructions.

### Runtime configuration

Set these environment variables when starting the container:

- `REACT_APP_RECAPTCHA_KEY`: required, nonempty reCAPTCHA site key.
- `REACT_APP_SITE_VERIFICATION`: optional site-verification value.
- `REACT_APP_GTM_ID`: optional Google Tag Manager ID.
- `REACT_APP_API_URL`: optional API base URL; leave empty for a same-origin API.

The startup script generates `data/vars.json` from these values before Nginx
starts. Values are public to browsers; do not put secrets in them. The same
image can be used in every environment. The existing deployment temporarily
provides these variables through environment files.

To test the configuration generator without Docker, install `jq` and run
`sh tests/entrypoint.test.sh`.

### Deploying your application to the cloud

First, build your image, e.g.: `docker build -t myapp .`.
If your cloud uses a different CPU architecture than your development
machine (e.g., you are on a Mac M1 and your cloud provider is amd64),
you'll want to build the image for that platform, e.g.:
`docker build --platform=linux/amd64 -t myapp .`.

Then, push it to your registry, e.g. `docker push myregistry.com/myapp`.

Consult Docker's [getting started](https://docs.docker.com/go/get-started-sharing/)
docs for more detail on building and pushing.

### References
* [Docker's Node.js guide](https://docs.docker.com/language/nodejs/)