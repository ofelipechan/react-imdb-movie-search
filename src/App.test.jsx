import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { vi } from 'vitest';
import axios from 'axios';
import App from './App';

vi.mock('./APIKey', () => ({ APIKey: 'mock-test-key' }));
vi.mock('axios', () => ({ default: { get: vi.fn() } }));

test('renders the IMDb search page and displays search results', async () => {
  axios.get.mockResolvedValueOnce({ data: { Search: [{
    Title: 'Example Movie', Year: '2020', imdbID: 'tt1234567', Poster: '/example.jpg',
  }] } });
  render(<App />);
  expect(screen.getByText(/IMDb Search/i)).toBeInTheDocument();
  fireEvent.change(screen.getByPlaceholderText(/search movies/i), { target: { value: 'Example Movie' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search' }));
  expect(await screen.findByText(/Example Movie/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Movie Details/i })).toHaveAttribute('href', '#/movie/tt1234567');
});
