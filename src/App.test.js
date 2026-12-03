import { act, fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders regional registration options', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /youth registration portal/i })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /register now/i })).toHaveLength(5);
  expect(screen.getByRole('heading', { name: /about youthility 2020/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /dr\. andrew bamusa koroma/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /contact youthility 2020/i })).toBeInTheDocument();
  expect(screen.getByRole('form', { name: /contact youthility 2020/i })).toBeInTheDocument();
});

test('quote controls change the displayed Youthility message', () => {
  render(<App />);

  expect(screen.getByText('Your story is part of Sierra Leone’s future.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /next quote/i }));
  expect(screen.getByText('Big dreams need room to grow. Your voice helps make that room.')).toBeInTheDocument();
});

test('quote rotation advances automatically and can be paused', () => {
  jest.useFakeTimers();
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /pause quote rotation/i }));
  act(() => jest.advanceTimersByTime(7000));
  expect(screen.getByText('Your story is part of Sierra Leone’s future.')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /resume quote rotation/i }));
  act(() => jest.advanceTimersByTime(7000));
  expect(screen.getByText('Big dreams need room to grow. Your voice helps make that room.')).toBeInTheDocument();
  jest.useRealTimers();
});

test('contact form validates required fields and displays demo confirmation', () => {
  render(<App />);
  const form = screen.getByRole('form', { name: /contact youthility 2020/i });
  const nameInput = screen.getByLabelText(/full name/i);
  const emailInput = screen.getByLabelText(/email address/i);
  const messageInput = screen.getByLabelText(/^message$/i);

  expect(nameInput).toBeRequired();
  expect(emailInput).toBeRequired();
  expect(messageInput).toBeRequired();
  fireEvent.change(nameInput, { target: { value: 'Test Visitor' } });
  fireEvent.change(emailInput, { target: { value: 'visitor@example.com' } });
  fireEvent.change(messageInput, { target: { value: 'I have a question about registration.' } });
  fireEvent.submit(form);

  expect(screen.getByRole('status')).toHaveTextContent(/has not sent it to an inbox/i);
});

test('opens regional details and requires consent before the form is ready', () => {
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: /register now/i })[0]);

  expect(screen.getByRole('dialog', { name: /northern region/i })).toBeInTheDocument();
  expect(screen.getByRole('checkbox')).not.toBeChecked();
  expect(screen.getByRole('button', { name: /registration form coming soon/i })).toBeDisabled();
});
