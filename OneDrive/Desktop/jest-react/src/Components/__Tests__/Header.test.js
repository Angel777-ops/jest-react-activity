import { render, screen } from '@testing-library/react';
import Header from '../Header/Header';
import '@testing-library/jest-dom';

describe('Header Component', () => {
  test('debe mostrar el título de la aplicación "One Frequency"', () => {
    render(<Header />);
    const titulo = screen.getByText(/One Frequency/i);
    expect(titulo).toBeInTheDocument();
  });

  test('debe tener la clase CSS correcta para el estilo', () => {
    render(<Header />);
    const titulo = screen.getByText(/One Frequency/i);
    expect(titulo).toHaveClass('title');
  });
});
