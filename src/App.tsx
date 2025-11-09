import { useState } from 'react';
import AuthPage from './components/AuthPage';
import HomePage from './components/HomePage';
import ChatWidget from './components/ChatWidget';
import './index.css';
import { User } from './types'; // Importar el tipo User

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Función para actualizar el estado del usuario desde componentes hijos
  const handleUserUpdate = (updatedUser: User) => {
    setUser(updatedUser);
  };

  return (
    <>
      {user ? (
        <>
          <HomePage user={user} onLogout={handleLogout} onUserUpdate={handleUserUpdate} />
          <ChatWidget user={user} />
        </>
      ) : (
        <AuthPage onLoginSuccess={handleLoginSuccess} />
      )}
    </>
  );
}

export default App;
