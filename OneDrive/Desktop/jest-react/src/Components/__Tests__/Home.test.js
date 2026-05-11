import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import configureStore from 'redux-mock-store';
import Home from '../Home/Home';

const mockStore = configureStore([]);

const cancionesMock = [
  { idTrack: '1', strTrack: 'One More Time', strArtist: 'Daft Punk', strAlbum: 'Discovery', strTrackThumb: null }
];

describe('Home Component', () => {
  test('renderiza la lista de canciones correctamente', () => {
    const store = mockStore({ library: { songs: [] } });
    render(
        <MemoryRouter>
          <Provider store={store}>
            <Home canciones={cancionesMock} />
          </Provider>
        </MemoryRouter>
    );

    expect(screen.getByText(/One More Time/i)).toBeInTheDocument();
    expect(screen.getByText(/Daft Punk/i)).toBeInTheDocument();
  });
});
