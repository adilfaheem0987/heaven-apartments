import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext.jsx'
import { SiteLayout } from './layouts/SiteLayout.jsx'

const marketplacePage = (name) =>
  lazy(() => import('./pages/MarketplacePages.jsx').then((module) => ({ default: module[name] })))
const customerPage = (name) =>
  lazy(() => import('./pages/CustomerPages.jsx').then((module) => ({ default: module[name] })))
const infoPage = (name) =>
  lazy(() => import('./pages/InfoPages.jsx').then((module) => ({ default: module[name] })))
const dashboardPage = (name) =>
  lazy(() => import('./pages/DashboardPage.jsx').then((module) => ({ default: module[name] })))
const AssistantPage = lazy(() =>
  import('./pages/AssistantPage.jsx').then((module) => ({ default: module.AssistantPage })),
)
const PriceEstimatePage = lazy(() =>
  import('./pages/PriceEstimatePage.jsx').then((module) => ({ default: module.PriceEstimatePage })),
)

const HomePage = marketplacePage('HomePage')
const DiscoverPage = marketplacePage('DiscoverPage')
const ListingDetailPage = marketplacePage('ListingDetailPage')
const ComparePage = marketplacePage('ComparePage')
const BookingPage = customerPage('BookingPage')
const ConfirmationPage = customerPage('ConfirmationPage')
const OwnerPage = customerPage('OwnerPage')
const AboutPage = infoPage('AboutPage')
const ContactPage = infoPage('ContactPage')
const NotFoundPage = infoPage('NotFoundPage')
const AuthPage = lazy(() =>
  import('./pages/AuthPage.jsx').then((module) => ({ default: module.AuthPage })),
)
const DashboardPage = dashboardPage('DashboardPage')
const AdminPage = dashboardPage('AdminPage')

function PageLoader() {
  return <div className="page-loader" role="status">Finding your place…</div>
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="login" element={<AuthPage mode="login" />} />
            <Route path="register" element={<AuthPage mode="register" />} />
            <Route path="forgot-password" element={<AuthPage mode="forgot" />} />
            <Route element={<SiteLayout />}>
              <Route index element={<HomePage />} />
              <Route path="discover" element={<DiscoverPage />} />
              <Route path="assistant" element={<AssistantPage />} />
              <Route path="price-estimate" element={<PriceEstimatePage />} />
              <Route path="apartments/:listingId" element={<ListingDetailPage />} />
              <Route path="compare" element={<ComparePage />} />
              <Route path="booking/:listingId" element={<BookingPage />} />
              <Route path="confirmation" element={<ConfirmationPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="dashboard/*" element={<DashboardPage />} />
              <Route path="owner/*" element={<OwnerPage />} />
              <Route path="admin/*" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </AppProvider>
    </BrowserRouter>
  )
}
