import { render, screen } from '@testing-library/react';
import App from './App';

test('renders sales dashboard loading state', () => {
  render(<App />);
  const loadingElement = screen.getByText(/Loading Dashboard/i);
  expect(loadingElement).toBeInTheDocument();
});
