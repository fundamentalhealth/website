import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./components/Home', () => ({ apiUrl, contactFormEnabled }: { apiUrl: string, contactFormEnabled: boolean }) => (
  <div data-testid="site" data-contact-form-enabled={String(contactFormEnabled)}>{apiUrl}</div>
));
jest.mock('react-gtm-module', () => ({
  __esModule: true,
  default: { initialize: jest.fn() }
}));
jest.mock('react-google-recaptcha-v3', () => ({
  GoogleReCaptchaProvider: ({ children }: { children: React.ReactNode }) => <div data-testid="recaptcha-provider">{children}</div>
}));

const config = {
  REACT_APP_RECAPTCHA_KEY: 'recaptcha-key',
  REACT_APP_SITE_VERIFICATION: 'verification',
  REACT_APP_GTM_ID: 'gtm-id',
  REACT_APP_API_URL: 'https://localhost:8000'
};

const fetchMock = jest.fn();

beforeEach(() => {
  fetchMock.mockReset();
  global.fetch = fetchMock;
});

test('loads runtime configuration before rendering the site', async () => {
  fetchMock.mockResolvedValue({ ok: true, json: async () => config });

  render(<App />);

  expect(screen.getByRole('status')).toHaveTextContent('Loading site configuration');
  expect(await screen.findByTestId('site')).toHaveTextContent(config.REACT_APP_API_URL);
  expect(screen.getByTestId('site')).toHaveAttribute('data-contact-form-enabled', 'true');
  expect(screen.getByTestId('recaptcha-provider')).toBeInTheDocument();
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock).toHaveBeenCalledWith('/data/vars.json');
});

test('disables the contact form and reCAPTCHA without an API or key', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    json: async () => ({
      ...config,
      REACT_APP_CONTACT_FORM_ENABLED: false,
      REACT_APP_RECAPTCHA_KEY: '',
      REACT_APP_API_URL: ''
    })
  });

  render(<App />);

  expect(await screen.findByTestId('site')).toHaveAttribute('data-contact-form-enabled', 'false');
  expect(screen.queryByTestId('recaptcha-provider')).not.toBeInTheDocument();
});

test('allows optional integrations and a same-origin API', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    json: async () => ({
      ...config,
      REACT_APP_SITE_VERIFICATION: '',
      REACT_APP_GTM_ID: '',
      REACT_APP_API_URL: ''
    })
  });

  render(<App />);

  expect(await screen.findByTestId('site')).toBeInTheDocument();
});

test.each(['/api', '../api'])('accepts a relative API base URL: %s', async apiUrl => {
  fetchMock.mockResolvedValue({
    ok: true,
    json: async () => ({ ...config, REACT_APP_API_URL: apiUrl })
  });

  render(<App />);

  expect(await screen.findByTestId('site')).toHaveTextContent(apiUrl);
});

test('removes trailing slashes from the API base URL', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    json: async () => ({ ...config, REACT_APP_API_URL: 'https://example.test/api///' })
  });

  render(<App />);

  expect(await screen.findByTestId('site')).toHaveTextContent('https://example.test/api');
  expect(screen.getByTestId('site')).not.toHaveTextContent('https://example.test/api/');
});

test.each([
  ['missing field', { ...config, REACT_APP_GTM_ID: undefined }],
  ['wrong field type', { ...config, REACT_APP_API_URL: 123 }],
  ['blank field', { ...config, REACT_APP_RECAPTCHA_KEY: '  ' }],
  ['non-boolean contact form flag', { ...config, REACT_APP_CONTACT_FORM_ENABLED: 'false' }],
  ['invalid API URL', { ...config, REACT_APP_API_URL: 'javascript:alert(1)' }],
  ['non-object', null]
])('shows an error for configuration with a %s', async (_description, invalidConfig) => {
  fetchMock.mockResolvedValue({ ok: true, json: async () => invalidConfig });

  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load valid site configuration');
  expect(screen.queryByTestId('site')).not.toBeInTheDocument();
});

test.each([
  ['HTTP error', () => Promise.resolve({ ok: false, status: 404 })],
  ['network error', () => Promise.reject(new Error('Network unavailable'))],
  ['invalid JSON', () => Promise.resolve({
    ok: true,
    json: () => Promise.reject(new Error('Invalid JSON'))
  })]
])('shows an error when loading configuration fails with an %s', async (_description, response) => {
  fetchMock.mockImplementation(response);

  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent('Unable to load valid site configuration');
  expect(screen.queryByTestId('site')).not.toBeInTheDocument();
});
