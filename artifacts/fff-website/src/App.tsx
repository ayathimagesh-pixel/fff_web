import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Layout } from '@/components/layout/Layout';

import Home from '@/pages/Home';
import About from '@/pages/About';
import GetInvolved from '@/pages/GetInvolved';
import MeetTheTeam from '@/pages/MeetTheTeam';
import Podcast from '@/pages/Podcast';
import Curriculum from '@/pages/Curriculum';
import Events from '@/pages/Events';

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/get-involved" component={GetInvolved} />
        <Route path="/meet-the-team" component={MeetTheTeam} />
        <Route path="/podcast" component={Podcast} />
        <Route path="/curriculum" component={Curriculum} />
        <Route path="/events" component={Events} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
