import React from 'react';
import './App.css';
import Home from './components/Home';
import { QueryClient, QueryClientProvider } from 'react-query';
import { ThemeProvider } from '@emotion/react';
import theme from './theme';
import { Helmet, HelmetProvider } from 'react-helmet-async';

const queryClient = new QueryClient()

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <div className="App">
          <Helmet>
            <meta name="google-site-verification" content="3PHOhvLM7K8Lxea9XlbfA3ZqkKYRPkd1Dxjg4yunAo4" />
            <meta name="description" content="FundaMental Health - Owner Marisa Karcz Claysen" />
            <meta name="robots" content="index,follow" />
            <link rel="icon" href="/fundamental_health.ico"></link>
            <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
            <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
            <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
            <title>FundaMental Health - Marisa Karcz Claysen</title>
            <script
              src='https://www.google.com/recaptcha/api.js'
            ></script>
            <script async src="https://www.googletagmanager.com/gtag/js?id=UA-194645811-1"></script>
            <script>
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());

                gtag('config', 'UA-194645811-1');
              `}
            </script>
          </Helmet>
          <ThemeProvider theme={theme}>
            <Home></Home>
          </ThemeProvider>
        </div>
      </QueryClientProvider>
    </HelmetProvider>
  );
}
export default App;
