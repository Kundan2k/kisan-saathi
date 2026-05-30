import MainLayout, { FullPageLayout } from './components/layout'
import LandingPage from './pages/LandingPage'

export default function App() {
  return (
    <FullPageLayout>
      <LandingPage />
    </FullPageLayout>
  )
}