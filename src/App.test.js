import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('renders regional registration options', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /agricultural graduate survey/i })).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: /view survey details/i })).toHaveLength(5);
  expect(screen.getByRole('heading', { name: /agricultural graduate employment research/i })).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 3, name: /sierra leone/i })).toHaveLength(5);
  expect(screen.getByRole('heading', { name: /dr\. andrew bamusa koroma/i })).toBeInTheDocument();
});

test('hero image carousel rotates, can pause, and supports manual navigation', () => {
  jest.useFakeTimers();
  render(<App />);
  const heroCarousel = screen.getByRole('region', { name: /images related to agricultural graduate research/i });
  const imageIndicators = within(heroCarousel).getAllByRole('button', { name: /show image/i });

  expect(imageIndicators[0]).toHaveAttribute('aria-pressed', 'true');
  act(() => jest.advanceTimersByTime(6000));
  expect(imageIndicators[1]).toHaveAttribute('aria-pressed', 'true');

  fireEvent.click(screen.getByRole('button', { name: /pause image rotation/i }));
  act(() => jest.advanceTimersByTime(6000));
  expect(imageIndicators[1]).toHaveAttribute('aria-pressed', 'true');

  fireEvent.click(screen.getByRole('button', { name: /next image/i }));
  expect(imageIndicators[2]).toHaveAttribute('aria-pressed', 'true');
  jest.useRealTimers();
});

test('quote controls change the displayed Youthility message', () => {
  render(<App />);

  expect(screen.getByText('A regional picture of agricultural graduates starts with each graduate’s experience.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /next quote/i }));
  expect(screen.getByText('Understanding employment status can help research identify where support may be needed.')).toBeInTheDocument();
});

test('quote rotation advances automatically and can be paused', () => {
  jest.useFakeTimers();
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /pause quote rotation/i }));
  act(() => jest.advanceTimersByTime(7000));
  expect(screen.getByText('A regional picture of agricultural graduates starts with each graduate’s experience.')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /resume quote rotation/i }));
  act(() => jest.advanceTimersByTime(7000));
  expect(screen.getByText('Understanding employment status can help research identify where support may be needed.')).toBeInTheDocument();
  jest.useRealTimers();
});

test('explains participation and data use without implying a website backend', () => {
  render(<App />);
  const participationSection = screen.getByRole('region', { name: /how to take part/i });
  expect(screen.getByRole('heading', { name: /how to take part/i })).toBeInTheDocument();
  expect(within(participationSection).getByRole('link', { name: /choose your region/i })).toHaveAttribute('href', '#regions');
  expect(screen.getByText(/this website does not collect or store survey responses/i)).toBeInTheDocument();
  expect(screen.getByText(/not be treated as a count of every agricultural graduate/i)).toBeInTheDocument();
  expect(screen.getByText(/who is responsible for the data/i)).toBeInTheDocument();
  expect(screen.queryByRole('form')).not.toBeInTheDocument();
});

test.each([
  ['Northern Region', 'https://forms.gle/qoeStQBmkDBja1Jg7'],
  ['North-West Region', 'https://forms.gle/4udNS6pAtZ4Qo54s7'],
  ['Eastern Region', 'https://forms.gle/2UbhoPhNDL4GbxpE8'],
  ['Southern Region', 'https://forms.gle/jRpAG2Waex8JMRUPA'],
  ['Western Area', 'https://forms.gle/zNe2pfixMNXHt9o59'],
])('%s opens its Google Form only after consent', (regionName, formUrl) => {
  render(<App />);
  const regionIndex = ['Northern Region', 'North-West Region', 'Eastern Region', 'Southern Region', 'Western Area'].indexOf(regionName);
  fireEvent.click(screen.getAllByRole('button', { name: /view survey details/i })[regionIndex]);

  const dialog = screen.getByRole('dialog', { name: new RegExp(regionName) });
  expect(dialog).toBeInTheDocument();
  expect(within(dialog).getByRole('checkbox')).not.toBeChecked();
  expect(within(dialog).queryByRole('link', { name: /open regional google form/i })).not.toBeInTheDocument();
  expect(screen.getByText(/the survey is intended to collect information from agricultural graduates/i)).toBeInTheDocument();

  fireEvent.click(within(dialog).getByRole('checkbox'));
  const formLink = within(dialog).getByRole('link', { name: /open regional google form opens in a new tab/i });
  expect(formLink).toHaveAttribute('href', formUrl);
  expect(formLink).toHaveAttribute('target', '_blank');
  expect(formLink).toHaveAttribute('rel', 'noopener noreferrer');
});
