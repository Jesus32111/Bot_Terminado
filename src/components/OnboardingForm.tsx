import { useState } from 'react';
import './OnboardingForm.css';
import { User } from '../types';

interface OnboardingFormProps {
  user: User;
  onSave: (data: { universidad: string; areasDeInteres: string }) => void;
}

export default function OnboardingForm({ user, onSave }: OnboardingFormProps) {
  const [universidad, setUniversidad] = useState('');
  const [areasDeInteres, setAreasDeInteres] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!universidad.trim() || !areasDeInteres.trim()) {
      setError('Ambos campos son obligatorios.');
      return;
    }
    setError('');
    setIsLoading(true);
    // The onSave prop will handle the API call and state update
    onSave({ universidad, areasDeInteres });
  };

  return (
    <div className="onboarding-overlay">
      <div className="onboarding-card">
        <div className="onboarding-header">
          <h2>¡Bienvenido, {user.nombre.split(' ')[0]}!</h2>
          <p>Para continuar, por favor completa tu perfil.</p>
        </div>
        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="form-group">
            <label htmlFor="universidad">Universidad</label>
            <input
              id="universidad"
              type="text"
              value={universidad}
              onChange={(e) => setUniversidad(e.target.value)}
              placeholder="Ej: Universidad Nacional de Ingeniería"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="areasDeInteres">Áreas de Interés</label>
            <textarea
              id="areasDeInteres"
              value={areasDeInteres}
              onChange={(e) => setAreasDeInteres(e.target.value)}
              placeholder="Ej: Desarrollo Web, IA, Ciberseguridad"
              rows={4}
              required
            />
            <small>Separa las áreas con comas.</small>
          </div>
          {error && <p className="error-message api-error">{error}</p>}
          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? 'Guardando...' : 'Guardar y Continuar'}
          </button>
        </form>
      </div>
    </div>
  );
}
