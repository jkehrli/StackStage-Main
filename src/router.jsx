import { lazy, Suspense } from 'react';
import { createBrowserRouter, Outlet, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import Layout from '@/pages/Layout';
import Landing from '@/pages/index';

// Every page except the landing page loads on demand, so the first visit
// downloads only the shell and the page being opened.
const PAGES = {
  Dashboard: lazy(() => import('@/pages/Dashboard')),
  Marketplace: lazy(() => import('@/pages/Marketplace')),
  Onboarding: lazy(() => import('@/pages/Onboarding')),
  StackAssessment: lazy(() => import('@/pages/StackAssessment')),
  StackPlanner: lazy(() => import('@/pages/StackPlanner')),
  StackExchange: lazy(() => import('@/pages/StackExchange')),
  StackChannels: lazy(() => import('@/pages/StackChannels')),
  Community: lazy(() => import('@/pages/Community')),
  CommunityPost: lazy(() => import('@/pages/CommunityPost')),
  StackStageCrew: lazy(() => import('@/pages/StackStageCrew')),
  BuyerPrivacyPolicy: lazy(() => import('@/pages/BuyerPrivacyPolicy')),
  VendorDashboard: lazy(() => import('@/pages/VendorDashboard')),
  VendorLanding: lazy(() => import('@/pages/VendorLanding')),
  YourLineup: lazy(() => import('@/pages/YourLineup')),
  FitSignal: lazy(() => import('@/pages/FitSignal')),
  DealHub: lazy(() => import('@/pages/DealHub')),
  StackIntel: lazy(() => import('@/pages/StackIntel')),
  TimingLens: lazy(() => import('@/pages/TimingLens')),
  NudgeCenter: lazy(() => import('@/pages/NudgeCenter')),
  BuyerFeedbackSummary: lazy(() => import('@/pages/BuyerFeedbackSummary')),
  Settings: lazy(() => import('@/pages/Settings')),
  Pricing: lazy(() => import('@/pages/Pricing')),
  Product: lazy(() => import('@/pages/Product')),
  Company: lazy(() => import('@/pages/Company')),
  Blog: lazy(() => import('@/pages/Blog')),
  HowItWorks: lazy(() => import('@/pages/HowItWorks')),
  DeepStackPlan: lazy(() => import('@/pages/DeepStackPlan')),
  NotionDeepStackPlan: lazy(() => import('@/pages/NotionDeepStackPlan')),
  SlackDeepStackPlan: lazy(() => import('@/pages/SlackDeepStackPlan')),
  SalesforceDeepStackPlan: lazy(() => import('@/pages/SalesforceDeepStackPlan')),
  DealSync: lazy(() => import('@/pages/DealSync')),
  VendorTagging: lazy(() => import('@/pages/VendorTagging')),
};

const NotFound = lazy(() => import('@/pages/NotFound'));

// Same lookup the Base44 export used: the last path segment, matched to a
// page name without regard to case. Layout picks the app shell, the
// onboarding shell or the public site from this name.
function currentPageName(pathname) {
  const last = pathname.replace(/\/+$/, '').split('/').pop() || '';
  if (!last) return 'index';
  return Object.keys(PAGES).find((name) => name.toLowerCase() === last.toLowerCase()) || 'NotFound';
}

function RootLayout() {
  const { pathname } = useLocation();
  return (
    <Layout currentPageName={currentPageName(pathname)}>
      <Suspense fallback={null}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <Landing /> },
      ...Object.entries(PAGES).map(([name, Page]) => ({
        path: createPageUrl(name),
        element: <Page />,
      })),
      { path: '*', element: <NotFound /> },
    ],
  },
]);
