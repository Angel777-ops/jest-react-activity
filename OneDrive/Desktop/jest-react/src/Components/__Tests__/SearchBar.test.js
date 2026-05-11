import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import { thunk } from 'redux-thunk';
import SearchBar from '../SearchBar/SearchBar';
import { MemoryRouter } from 'react-router-dom';

const mockStore = configureStore([thunk]);

describe('SearchBar Component', () => {
  let store;
  beforeEach(() => {
    store = mockStore({});
    store.dispatch = jest.fn(); // Mock del dispatch
  });

  test('el input de búsqueda se renderiza correctamente', () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
        <SearchBar />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByPlaceholderText(/Busca un Artista/i)).toBeInTheDocument();
  });

  test('el usuario puede escribir en el input', () => {
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );
    const input = screen.getByPlaceholderText(/Busca un Artista/i);
    fireEvent.change(input, { target: { value: 'Daft Punk' } });
    expect(input.value).toBe('Daft Punk');
  });
});
