import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./pages/Layout"
import Home from "./pages/Home"
import About from "./pages/About"
import VansList from "./pages/vans/VansList"
import VansDetails from "./pages/vans/VansDetails"
import HostLayout from "./pages/host/HostLayout"
import Dashboard from "./pages/host/Dashboard"
import Income from "./pages/host/Income"
import Reviews from "./pages/host/Reviews"
import HVansList from "./pages/host/vans/HVansList"
import HVanDetails from "./pages/host/vans/HVanDetails"
import HVanInfo from "./pages/host/vans/HVanInfo"
import HVanPricing from "./pages/host/vans/HVanPricing"
import HVanPhotos from "./pages/host/vans/HVanPhotos"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="vans" element={<VansList />} />
          <Route path="vans/:id" element={<VansDetails />} />

          <Route path="host" element={<HostLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="income" element={<Income />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="vans" element={<HVansList />} />
            <Route path="vans/:id" element={<HVanDetails />}>
              <Route index element={<HVanInfo />} />
              <Route path="pricing" element={<HVanPricing />} />
              <Route path="photos" element={<HVanPhotos />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
