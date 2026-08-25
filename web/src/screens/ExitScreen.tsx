import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import { useSession } from '../session/useSession';
import styles from './PlaceholderScreen.module.css';

export function ExitScreen() {
  const navigate = useNavigate();
  const { active, endSession, startSession } = useSession();

  useEffect(() => {
    if (active) {
      endSession();
    }
  }, [active, endSession]);

  function restart() {
    startSession();
    navigate('/');
  }

  return (
    <div className={styles.layout}>
      <PageHeader description="Option 3 of the legacy main menu." title="Session Ended" />
      <EmptyState
        description="The session has been released, as CICS did on PF3 from the main menu. Start a new session to return to the menu."
        title="Thank you for using the Portfolio Management System"
      >
        <div className={styles.actions}>
          <Button onClick={restart} variant="primary">
            Start new session
          </Button>
        </div>
      </EmptyState>
    </div>
  );
}
