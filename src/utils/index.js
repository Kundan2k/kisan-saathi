// Layout barrel — single import point
// import MainLayout, { Container, Section, PageHeader, Grid } from '@/components/layout'

export { default }                 from './MainLayout'
export { default as Navbar }       from './Navbar'
export { default as Footer }       from './Footer'
export {
  Container,
  Section,
  PageHeader,
  Grid,
  FullPageLayout,
  AuthLayout,
  DashboardLayout,
} from './MainLayout'
