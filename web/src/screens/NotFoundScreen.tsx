import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import styles from './PlaceholderScreen.module.css';

export function NotFoundScreen() {
  const navigate = useNavigate();

  return (
    <div className={styles.layout}>
      <PageHeader title="Function Not Available" />
      <EmptyState
        description="The requested function code is not defined. Return to the main menu and select a valid option."
        title="Invalid function"
      >
        <div className={styles.actions}>
          <Button onClick={() => navigate('/')} variant="primary">
            Back to menu
          </Button>
        </div>
      </EmptyState>
    </div>
  );
}
