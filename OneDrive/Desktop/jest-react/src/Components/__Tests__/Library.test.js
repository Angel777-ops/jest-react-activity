import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import configureStore from 'redux-mock-store';
import Library from '../Library/Library';
import axios from 'axios';
jest.mock('axios');

const mockStore = configureStore([]);

describe('Library Component', () => {
  test('muestra mensaje cuando la biblioteca está vacía', () => {
    const store = mockStore({ library: { songs: [] } });
    render(
      <MemoryRouter>
        <Provider store={store}>
          <Library />
        </Provider>
      </MemoryRouter>
    );
    expect(screen.getByText(/Tu biblioteca está vacía/i)).toBeInTheDocument();
  });

  test('renderiza canciones guardadas', () => {
    const store = mockStore({ 
      library: { songs: [{ idTrack: '1', strTrack: 'Starboy', strArtist: 'The Weeknd' }] } 
    });
    render(
      <MemoryRouter>
        <Provider store={store}>
          <Library />
        </Provider>
      </MemoryRouter>
    );
    expect(screen.getByText(/Starboy/i)).toBeInTheDocument();
    expect(screen.getByText(/Eliminar/i)).toBeInTheDocument();
  });
});
