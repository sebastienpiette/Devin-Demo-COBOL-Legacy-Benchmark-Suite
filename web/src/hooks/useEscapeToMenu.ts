import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/** Esc stands in for PF3: return to the main menu from any other screen. */
export function useEscapeToMenu(): void {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === '/') {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        navigate('/');
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, pathname]);
}
