import { BrowserRouter, Navigate, Route, Routes } from 'react-router'

import { AdminLayout } from '@/components/layout/AdminLayout'
import { Layout } from '@/components/layout/Layout'
import { MOCK_IS_SIGNED_IN } from '@/constants/app.constant'
import { ROUTE_PATHS } from '@/constants/navigation.constant'
import Admin from '@/pages/Admin'
import AdminColours from '@/pages/AdminColours'
import AdminDesigns from '@/pages/AdminDesigns'
import AdminSettings from '@/pages/AdminSettings'
import AdminUsers from '@/pages/AdminUsers'
import Auth from '@/pages/Auth'
import ColourLibrary from '@/pages/ColourLibrary'
import ColourPreview from '@/pages/ColourPreview'
import Dashboard from '@/pages/Dashboard'
import HowToUse from '@/pages/HowToUse'
import Landing from '@/pages/Landing'
import Upload from '@/pages/Upload'
import WallSelection from '@/pages/WallSelection'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout variant="public" />}>
        <Route index element={<Landing />} />
        <Route path={ROUTE_PATHS.auth} element={<Auth />} />
      </Route>
      <Route element={<Layout variant={MOCK_IS_SIGNED_IN ? 'app' : 'public'} />}>
        <Route path={ROUTE_PATHS.howToUse} element={<HowToUse />} />
      </Route>
      <Route element={<Layout variant="app" />}>
        <Route path={ROUTE_PATHS.dashboard} element={<Dashboard />} />
        <Route path={ROUTE_PATHS.upload} element={<Upload />} />
        <Route path={ROUTE_PATHS.wallSelection} element={<WallSelection />} />
        <Route path={ROUTE_PATHS.colourPreview} element={<ColourPreview />} />
        <Route path={ROUTE_PATHS.colourLibrary} element={<ColourLibrary />} />
      </Route>
      <Route element={<AdminLayout />}>
        <Route path={ROUTE_PATHS.admin} element={<Admin />} />
        <Route path={ROUTE_PATHS.adminColours} element={<AdminColours />} />
        <Route path={ROUTE_PATHS.adminUsers} element={<AdminUsers />} />
        <Route path={ROUTE_PATHS.adminDesigns} element={<AdminDesigns />} />
        <Route path={ROUTE_PATHS.adminSettings} element={<AdminSettings />} />
      </Route>
      <Route path="*" element={<Navigate to={ROUTE_PATHS.landing} replace />} />
    </Routes>
  </BrowserRouter>
)

export default App
