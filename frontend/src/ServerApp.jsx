import { StaticRouter } from 'react-router';
import { AppContent } from './App';

export default function ServerApp({ location }) {
  return (
    <StaticRouter location={location}>
      <AppContent />
    </StaticRouter>
  );
}
