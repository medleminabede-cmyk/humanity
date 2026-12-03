import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { PageHeader } from './components/PageHeader';
import { findRoom } from './data/exhibitions';
import { periods } from './data/timeline';
import { useHashRoute } from './hooks/useHashRoute';
import { Collection } from './pages/Collection/Collection';
import { InventionPage } from './pages/Collection/InventionPage';
import { Home } from './pages/Home/Home';
import { Museum } from './pages/Museum/Museum';
import { RoomPage } from './pages/Museum/RoomPage';
import { PassportPage } from './pages/Passport/PassportPage';
import { QuizPage } from './pages/Quiz/QuizPage';
import { TimelinePage } from './pages/Timeline/TimelinePage';
import { Tour } from './pages/Tour/Tour';
import { findInvention, findPeriod } from './utils/museum';
import type { Route } from './utils/routing';

/** Returns the page for a route, or null when it does not exist. */
function resolvePage({ page, param }: Route) {
  switch (page) {
    case 'home': return <Home />;
    case 'museum': return <Museum />;
    case 'collection': return <Collection />;
    case 'tour': return <Tour />;
    case 'passport': return <PassportPage />;
    case 'quiz': return <QuizPage />;
    case 'room': {
      const room = findRoom(param ?? '');
      return room && <RoomPage room={room} />;
    }
    case 'invention': {
      const invention = findInvention(param ?? '');
      return invention && <InventionPage invention={invention} />;
    }
    case 'timeline': {
      const period = param === null ? periods[0] : findPeriod(param);
      return period ? <TimelinePage period={period} /> : null;
    }
    default: return null;
  }
}

export function App() {
  const route = useHashRoute();
  const content = resolvePage(route);
  const path = `${route.page}/${route.param ?? ''}`;
  return (
    <Layout page={content ? route.page : 'notfound'} path={path}>
      <ErrorBoundary key={path}>
        {content ?? (
          <>
            <PageHeader title="Page not found" lead="This room does not exist in the museum." />
            <a className="btn" href="#/">Back to the entrance</a>
          </>
        )}
      </ErrorBoundary>
    </Layout>
  );
}
