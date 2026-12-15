# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Local setup

Install dependencies and create a local runtime configuration:

```sh
yarn install --frozen-lockfile
cp public/data/vars.local.example.json public/data/vars.json
yarn start
```

Edit `public/data/vars.json` with the development values. The existing
`.env.development` contains the corresponding `REACT_APP_*` values, but the
application now reads these settings from JSON instead. The example's `N/A`
values let the site load but do not enable integrations such as reCAPTCHA.
Set the boolean `REACT_APP_CONTACT_FORM_ENABLED` to `false` to hide the message
form while keeping the contact details. It defaults to `true` when omitted.
The other settings must be strings; the reCAPTCHA key must not be blank when the
form is enabled. Use the development API base URL for `REACT_APP_API_URL`,
without a query or fragment, or an empty string for a same-origin API or when
the form is disabled. The GTM ID and site-verification value can be empty.

The local JSON file is Git-ignored and excluded from the Docker build. Runtime
configuration is served to every browser and must never contain secrets. The
application loads the same `data/vars.json` path in every environment. The
container generates that file from its environment variables at startup; see
the [Docker documentation](readme.docker.md).

Local Docker or Compose is not required. Run `yarn test` and `yarn build` to
validate changes.

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `yarn test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `yarn eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
