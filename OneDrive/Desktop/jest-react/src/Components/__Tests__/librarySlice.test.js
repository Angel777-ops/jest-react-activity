import libraryReducer, { addSong, removeSong } from '../../redux/librarySlice';

describe('Library Slice', () => {
  const initialState = { songs: [] };
  const mockSong = { idTrack: '123', strTrack: 'Starboy', strArtist: 'The Weeknd' };

  test('debe retornar el estado inicial', () => {
    expect(libraryReducer(undefined, { type: undefined })).toEqual(initialState);
  });

  test('debe agregar una canción a la biblioteca (addSong)', () => {
    const action = addSong(mockSong);
    const state = libraryReducer(initialState, action);
    
    expect(state.songs).toHaveLength(1);
    expect(state.songs[0].strTrack).toBe('Starboy');
  });

  test('no debe agregar una canción si ya existe (evitar duplicados)', () => {
    const stateWithSong = { songs: [mockSong] };
    const action = addSong(mockSong);
    const state = libraryReducer(stateWithSong, action);
    
    expect(state.songs).toHaveLength(1); // Sigue siendo 1
  });

  test('debe eliminar una canción por idTrack (removeSong)', () => {
    const stateWithSong = { songs: [mockSong] };
    const action = removeSong('123');
    const state = libraryReducer(stateWithSong, action);
    
    expect(state.songs).toHaveLength(0);
  });
});
