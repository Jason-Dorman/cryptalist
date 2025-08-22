import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';

it('renders the manifesto heading', () => {
  render(<App />);
  expect(screen.getByText(/The Cryptalist Manifesto/i)).toBeInTheDocument();
});

it('renders exactly 10 principles', () => {
  render(<App />);
  const section = screen.getByTestId('principles-section');
  const cards = within(section).getAllByTestId(/principle-card-/);
  expect(cards).toHaveLength(10);
});

it('shows the Builders > spectators tile correctly', () => {
  render(<App />);
  expect(screen.getByTestId('builders-vs-spectators')).toHaveTextContent('Builders > spectators');
});
