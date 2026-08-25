import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import styles from './PlaceholderScreen.module.css';

export function PositionInquiryScreen() {
  const navigate = useNavigate();

  return (
    <div className={styles.layout}>
      <PageHeader
        description="Option 1 of the legacy main menu (INQPORT)."
        title="Portfolio Position Inquiry"
      />
      <EmptyState
        description="Account entry, position lines and paging arrive in the next phase. Navigation is wired now so the menu can be reviewed end to end."
        title="Screen not implemented yet"
      >
        <div className={styles.actions}>
          <Button onClick={() => navigate('/')}>Back to menu</Button>
        </div>
      </EmptyState>
    </div>
  );
}
