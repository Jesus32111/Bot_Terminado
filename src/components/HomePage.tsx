import { useState, useRef, useEffect } from 'react';
import CoursesSection from './CoursesSection';
import OnboardingForm from './OnboardingForm'; // Importar el nuevo formulario
import './HomePage.css';
import { User } from '../types'; // Importar el tipo User

interface HomePageProps {
  user: User;
  onLogout: () => void;
  onUserUpdate: (updatedUser: User) => void; // Prop para actualizar el usuario en App.tsx
}

export default function HomePage({ user, onLogout, onUserUpdate }: HomePageProps) {
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [profileImage, setProfileImage] = useState('https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2');
  const profileCardRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Estado para el formulario de bienvenida
  const [showOnboarding, setShowOnboarding] = useState(false);

  // Comprobar si el usuario necesita completar el formulario de bienvenida
  useEffect(() => {
    if (user && !user.universidad) {
      setShowOnboarding(true);
    } else {
      setShowOnboarding(false);
    }
  }, [user]);

  // Cerrar la tarjeta de perfil al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileCardRef.current && !profileCardRef.current.contains(event.target as Node)) {
        setShowProfileCard(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileCardRef]);

  const handleOnboardingSave = async (data: { universidad: string; areasDeInteres: string }) => {
    try {
      const response = await fetch(`http://localhost:3001/users/${user.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('No se pudo actualizar el perfil.');
      }

      const updatedUser = await response.json();
      onUserUpdate(updatedUser); // Actualizar el estado del usuario en el componente padre (App.tsx)
      setShowOnboarding(false); // Cerrar el formulario si tiene éxito

    } catch (error) {
      console.error('Error al guardar datos de bienvenida:', error);
      // Aquí se podría mostrar un mensaje de error en el propio formulario
    }
  };

  const handleProfileImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="homepage-container">
      {/* Renderizar el formulario de bienvenida como una superposición */}
      {showOnboarding && <OnboardingForm user={user} onSave={handleOnboardingSave} />}

      <header className="homepage-header">
        <img src="/assets/logo.png" alt="Crece +Perú Logo" className="homepage-logo" />
        <nav className="homepage-nav">
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#cursos">Cursos</a></li>
            <li><a href="#mi-progreso" className="nav-link-progress">Mi Progreso</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </nav>
        <div className="user-actions">
          <div className="user-info-trigger" onClick={() => setShowProfileCard(!showProfileCard)}>
            <span>Hola, {user.nombre.split(' ')[0]}</span>
            {showProfileCard && (
              <div className="profile-card" ref={profileCardRef}>
                <div className="profile-card-header">
                  <div className="profile-card-image-container" onClick={handleProfileImageClick}>
                    <img src={profileImage} alt="Profile" className="profile-card-image" />
                    <div className="profile-image-overlay">
                      <span>Subir</span>
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: 'none' }}
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </div>
                  <h3>{user.nombre}</h3>
                </div>
                <div className="profile-card-details">
                  <p><strong>Nombre completo:</strong> {user.nombre}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Carrera:</strong> {user.carrera}</p>
                  {user.universidad && <p><strong>Universidad:</strong> {user.universidad}</p>}
                </div>
              </div>
            )}
          </div>
          <button onClick={onLogout} className="logout-button">
            Cerrar Sesión
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="logout-icon">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </button>
        </div>
      </header>
      <main className="homepage-main">
        <section className="hero-section">
          <div className="hero-content">
            <h1>Desbloquea tu Potencial con Crece +Perú</h1>
            <p>Accede a cursos de certificación de alta calidad y transforma tu futuro profesional.</p>
            <button className="hero-cta-button">Explorar Cursos</button>
          </div>
        </section>
        <CoursesSection />
      </main>
    </div>
  );
}
