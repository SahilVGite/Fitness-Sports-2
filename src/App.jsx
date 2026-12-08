import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import Coaches from './pages/Coaches'
import Home from './pages/Home'
import Membership from './pages/Membership'
import NotFound from './pages/NotFound'
import Programs from './pages/Programs'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="programs" element={<Programs />} />
        <Route path="coaches" element={<Coaches />} />
        <Route path="membership" element={<Membership />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
