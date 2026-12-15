import React from 'react';
import { render, screen } from '@testing-library/react';
import ContactSection from './ContactSection';

jest.mock('./ContactUsForm', () => () => <div>Message form</div>);

const contact = {
  addressLineOne: '123 Example Street',
  addressLineTwo: 'Suite 1',
  city: 'Example',
  state: 'MI',
  zip: 12345,
  phone: '555-0100',
  fax: '555-0101',
  companyFullName: 'Example',
  companyShortName: 'Example',
  mapUrl: 'https://example.test/map',
  openMapUrl: 'https://example.test'
};

test.each([true, false])('renders contact details with the form flag set to %s', enabled => {
  render(
    <ContactSection
      data={contact}
      apiUrl=""
      contactFormEnabled={enabled}
      color="white"
      divider={<div />}
    />
  );

  expect(screen.getByRole('heading', { name: 'Contact Us' })).toBeInTheDocument();
  expect(screen.getByText('555-0100')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Call us' })).toHaveAttribute('href', 'tel:555-0100');
  if (enabled) {
    expect(screen.getByText('Message form')).toBeInTheDocument();
  } else {
    expect(screen.queryByText('Message form')).not.toBeInTheDocument();
  }
});
