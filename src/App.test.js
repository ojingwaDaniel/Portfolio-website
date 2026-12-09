import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';
import Experience from './components/Experience';

beforeAll(() => {
  window.matchMedia = query => ({
    matches: query === '(prefers-reduced-motion: reduce)',
    media: query,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  });
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterEach(() => {
  window.history.replaceState({}, '', '/');
  delete document.documentElement.dataset.theme;
  localStorage.clear();
});

test('renders the portfolio and filters real projects', async () => {
  render(<App />);
  expect(await screen.findByRole('heading', { level: 1, name: /ojingwa daniel nmesoma/i }, { timeout: 5000 })).toBeInTheDocument();
  const sectionTitles = screen.getAllByRole('heading', { level: 2 }).map(heading => heading.textContent);
  expect(sectionTitles.slice(0, 3)).toEqual(['About me', 'Technical stack', 'Selected work']);
  expect(screen.queryByText(/An invoice management and payment platform/)).not.toBeInTheDocument();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'View projects' }));
  const filter = await screen.findByRole('group', { name: /project filters/i }, { timeout: 5000 });
  const work = within(screen.getByRole('region', { name: 'Selected work' }));
  expect(work.getAllByRole('article')).toHaveLength(6);
  const invoice = screen.getByRole('button', { name: 'Invoice Payment System' });
  expect(invoice).toHaveAttribute('aria-haspopup', 'dialog');
  expect(screen.queryByRole('link', { name: /live for invoice/i })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'View all projects' }));
  expect(work.getAllByRole('article')).toHaveLength(15);
  fireEvent.click(within(filter).getByRole('button', { name: 'IT support' }));
  expect(screen.getByRole('heading', { name: 'Event IT Support & Network Setup' })).toBeInTheDocument();
  await waitFor(() => expect(screen.queryByRole('heading', { name: 'Invoice Payment System' })).not.toBeInTheDocument());
}, 15000);

test('shows the QA contract and downloads the current PDF', () => {
  render(<Experience />);
  expect(screen.getByRole('heading', { name: 'Quality Assurance Tester (Contract)' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('href', '/Ojingwa_Daniel_Nmesoma_CV.pdf');
});
test('switches theme and persists the explicit preference', async () => {
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: 'Switch to light theme' }, { timeout: 5000 }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(localStorage.getItem('portfolio-theme')).toBe('light');
});

test('shows the 404 for an unknown path', async () => {
  window.history.replaceState({}, '', '/missing');
  render(<App />);
  expect(await screen.findByRole('heading', { name: 'Page not found.' }, { timeout: 5000 })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Return to portfolio' })).toHaveAttribute('href', '/');
});
