import { render, screen } from '@testing-library/react';
import App from './App';

test('renders vacation rentals app', () => {
  render(<App />);
  const linkElement = screen.getByText(/Vacation Rentals/i);
  expect(linkElement).toBeInTheDocument();
}); 