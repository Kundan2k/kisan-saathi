import { createBrowserRouter } from 'react-router-dom';
import MainLayout, { AuthLayout, DashboardLayout } from '@layouts/MainLayout';
import HomePage from '@pages/HomePage';

function PlaceholderPage({ name }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4"
      style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700
                     flex items-center justify-center text-3xl shadow-lg"
        style={{ borderRadius: '18px 18px 18px 6px' }}>🌱</div>
      <h2 className="text-2xl font-bold text-neutral-800">{name}</h2>
      <p className="text-neutral-400 text-sm">Coming in the next session.</p>
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true,         element: <HomePage /> },
      { path: 'marketplace', element: <PlaceholderPage name="Marketplace" /> },
      { path: 'mandi',       element: <PlaceholderPage name="Mandi Prices" /> },
      { path: 'weather',     element: <PlaceholderPage name="Weather" /> },
      { path: 'advisory',    element: <PlaceholderPage name="Crop Advisory" /> },
      { path: 'schemes',     element: <PlaceholderPage name="Government Schemes" /> },
      { path: 'about',       element: <PlaceholderPage name="About Us" /> },
      { path: 'blog',        element: <PlaceholderPage name="Blog" /> },
      { path: 'contact',     element: <PlaceholderPage name="Contact" /> },
      { path: 'faq',         element: <PlaceholderPage name="FAQ" /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: 'login',    element: <PlaceholderPage name="Login" /> },
      { path: 'register', element: <PlaceholderPage name="Register" /> },
    ],
  },
  {
    element: <DashboardLayout />,
    children: [
      { path: 'dashboard', element: <PlaceholderPage name="Dashboard" /> },
      { path: 'my-crops',  element: <PlaceholderPage name="My Crops" /> },
      { path: 'sell',      element: <PlaceholderPage name="Sell Produce" /> },
    ],
  },
]);

export default router;