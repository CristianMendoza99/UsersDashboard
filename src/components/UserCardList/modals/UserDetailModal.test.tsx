import { render, screen, fireEvent } from '@testing-library/react';
import UserDetailModal from './UserDetailModal';
import '@testing-library/jest-dom';

const mockUser = {
  name: { first: 'Jimmy', last: 'Butler' },
  dob: { age: 30 },
  gender: 'male',
  email: 'jimmy.butler@example.com',
  picture: { large: 'https://randomuser.me/api/portraits/men/54.jpg' },
  location: {
    coordinates: {
      latitude: '-6.5558',
      longitude: '-104.0357',
    },
  },
};

describe('UserDetailModal', () => {
  it('no renderiza si no hay usuario', () => {
    const { container } = render(<UserDetailModal open={true} onClose={jest.fn()} user={null} />);
    expect(container.firstChild).toBeNull();
  });

it('muestra nombre completo, edad, género y email', () => {
  render(<UserDetailModal open={true} onClose={jest.fn()} user={mockUser} />);

  expect(screen.getByText('Jimmy Butler')).toBeInTheDocument();

  // Buscar el párrafo que contiene "Edad:"
  const edadElement = screen.getByText('Edad:').closest('p');
  expect(edadElement).toHaveTextContent('Edad:');
  expect(edadElement).toHaveTextContent('30');

  const generoElement = screen.getByText('Género:').closest('p');
  expect(generoElement).toHaveTextContent('Masculino');

  const emailElement = screen.getByText('Email:').closest('p');
  expect(emailElement).toHaveTextContent('jimmy.butler@example.com');
});



  it('muestra el avatar con la imagen correcta', () => {
    render(<UserDetailModal open={true} onClose={jest.fn()} user={mockUser} />);
    
    const avatar = screen.getByRole('img');
    expect(avatar).toHaveAttribute('src', mockUser.picture.large);
  });

  it('muestra el mapa embebido si hay coordenadas válidas', () => {
    render(<UserDetailModal open={true} onClose={jest.fn()} user={mockUser} />);

    const iframe = screen.getByTitle('Google Maps');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      'src',
      expect.stringContaining(`maps.google.com/maps?q=${mockUser.location.coordinates.latitude},${mockUser.location.coordinates.longitude}`)
    );
  });

  it('ejecuta onClose cuando se cierra el modal con Escape', () => {
    const handleClose = jest.fn();
    render(<UserDetailModal open={true} onClose={handleClose} user={mockUser} />);

    const modalContainer = screen.getByRole('presentation');
    fireEvent.keyDown(modalContainer, { key: 'Escape', code: 'Escape' });

    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
