import React from 'react';
import TagManager from 'react-gtm-module';
import './App.css';
import Home from './components/Home';
import { QueryClient, QueryClientProvider } from 'react-query';
import { ThemeProvider } from '@emotion/react';
import theme from './theme';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { useFetch } from './api/useFetch';
import { isEnvironmentVariables } from './components/EnvProps';

const queryClient = new QueryClient()
const configUrl = `${process.env.PUBLIC_URL || ''}/data/vars.json`;

function App() {
  const { data, loading, error } = useFetch<unknown>(configUrl);
  if(loading)
  {
    return <p role="status">Loading site configuration...</p>
  }
  if (error || !isEnvironmentVariables(data))
  {
    return <p role="alert">Unable to load valid site configuration. {error || 'Check the configuration file.'}</p>
  }
  const tagManagerArgs = {
    gtmId: data.REACT_APP_GTM_ID,
    events: {
      contactSubmit: 'Contact Submit'
    }
  }

  TagManager.initialize(tagManagerArgs);
  const contactFormEnabled = data.REACT_APP_CONTACT_FORM_ENABLED !== false;
  
  const site = (
    <QueryClientProvider client={queryClient}>
          <div className="App">
            <Helmet>
              <meta name="google-site-verification" content={data.REACT_APP_SITE_VERIFICATION} />
              <meta name="description" content="FundaMental Health - Owner Marisa Karcz Claysen" />
              <meta name="robots" content="index,follow" />
              <link rel="icon" href="/fundamental_health.ico"></link>
              <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
              <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
              <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
              <title>FundaMental Health - Marisa Karcz Claysen</title>
              <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto:300,400,500,700&display=swap"/>
            </Helmet>
            <ThemeProvider theme={theme}>
              <Home apiUrl={data.REACT_APP_API_URL.replace(/\/+$/, '')} contactFormEnabled={contactFormEnabled}></Home>
            </ThemeProvider>
          </div>
    </QueryClientProvider>
  );

  return (
    <HelmetProvider>
      {contactFormEnabled ? (
        <GoogleReCaptchaProvider reCaptchaKey={data.REACT_APP_RECAPTCHA_KEY} language='en'>
          {site}
        </GoogleReCaptchaProvider>
      ) : site}
    </HelmetProvider>
  );
}
export default App;
