import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import PageShell from '../components/common/PageShell';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <PageShell
      title="Page Not Found"
      description="The requested route does not exist on this platform."
      route="404"
      icon={AlertTriangle}
    >
      <Link to="/">
        <Button variant="primary">Return to Home</Button>
      </Link>
    </PageShell>
  );
}
