import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { SolutionsOverviewPage } from './pages/SolutionsOverviewPage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { SolarImageVaultPage } from './pages/SolarImageVaultPage'
import { IndustriesPage } from './pages/IndustriesPage'
import { AboutPage } from './pages/AboutPage'
import {
  CareersPage,
  InsightsPage,
  OurWorkPage,
} from './pages/WorkInsightsCareersPages'
import {
  ContactPage,
  FaqsPage,
  LegalPage,
} from './pages/ContactAndFaqPages'

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solutions" element={<SolutionsOverviewPage />} />
          <Route path="/solutions/ai" element={<ServiceDetailPage variant="ai" />} />
          <Route path="/solutions/cloud" element={<ServiceDetailPage variant="cloud" />} />
          <Route path="/solutions/automation" element={<ServiceDetailPage variant="automation" />} />
          <Route path="/solutions/enterprise" element={<ServiceDetailPage variant="enterprise" />} />
          <Route path="/products/solar-image-vault" element={<SolarImageVaultPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/:slug" element={<IndustriesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/work" element={<OurWorkPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightsPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/legal/privacy" element={<LegalPage title="Privacy Policy" />} />
          <Route path="/legal/terms" element={<LegalPage title="Terms of Use" />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
