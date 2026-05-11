import searchReducer, { resetResults } from '../../redux/searchSlice';
import axios from 'axios';
jest.mock('axios'); // Mockeamos axios para controlar las respuestas de la API

describe('Search Slice', () => {
  const initialState = {
    results: [],
    loading: false,
    error: null
  };

  test('debe limpiar los resultados (resetResults)', () => {
    const stateWithData = { results: [{ id: 1 }], loading: false, error: 'error' };
    const state = searchReducer(stateWithData, resetResults());
    
    expect(state.results).toEqual([]);
    expect(state.error).toBeNull();
  });

  // Testeando los Extra Reducers (Asíncronos)
  test('debe poner loading en true cuando la búsqueda está pendiente', () => {
    const action = { type: 'search/fetchSongs/pending' };
    const state = searchReducer(initialState, action);
    
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  test('debe guardar los resultados cuando la búsqueda es exitosa (fulfilled)', () => {
    const mockPayload = [{ idTrack: '1', strTrack: 'Save Your Tears' }];
    const action = { type: 'search/fetchSongs/fulfilled', payload: mockPayload };
    const state = searchReducer(initialState, action);
    
    expect(state.loading).toBe(false);
    expect(state.results).toEqual(mockPayload);
  });

  test('debe guardar el mensaje de error cuando la búsqueda falla (rejected)', () => {
    const errorMessage = "¡No se encontró nada con esos datos!. :(";
    const action = { type: 'search/fetchSongs/rejected', payload: errorMessage };
    const state = searchReducer(initialState, action);
    
    expect(state.loading).toBe(false);
    expect(state.results).toEqual([]);
    expect(state.error).toBe(errorMessage);
  });
});
