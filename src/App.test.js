import { render, screen } from '@testing-library/react';
import App from './App';

test('redirects the root URL to the auth login screen', () => {
  window.history.pushState({}, '', '/');

  render(<App />);

  expect(screen.getByText(/demo seller login/i)).toBeInTheDocument();
});
