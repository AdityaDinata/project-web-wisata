import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import { useState } from 'react'
import Login from './pages/Login'
import './App.css'
import './style.css'

/* =========================
   USER
========================= */

import Dashboard from './pages/Dashboard'
import Alternatif from './pages/Alternatif'
import Kriteria from './pages/Kriteria'
import Hasil from './pages/Hasil'
import Grafik from './pages/Grafik'
import Preferensi from './pages/Preferensi'
import KriteriaAdmin from './pages/admin/kriteriaAdmin'
/* =========================
   ADMIN
========================= */
import HasilAdmin from './pages/admin/hasilAdmin'
import AdminDashboard from './pages/admin/adminDashboard'
import AlternatifAdmin from './pages/admin/alternatifAdmin'
import MatriksKeputusan from './pages/admin/matriksKeputusan'
import GrafikAdmin from './pages/admin/grafikAdmin'
function App() {

  const [showSidebar, setShowSidebar] = useState(true)

  return (

    <BrowserRouter>

      <Routes>

        {/* =========================
            USER
        ========================= */}

        <Route
          path="/"
          element={
            <Dashboard
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />

        <Route
          path="/alternatif"
          element={
            <Alternatif
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />

        <Route
          path="/kriteria"
          element={
            <Kriteria
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />

        <Route
          path="/preferensi"
          element={
            <Preferensi
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />

        <Route
          path="/hasil"
          element={
            <Hasil
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />

        <Route
          path="/grafik"
          element={
            <Grafik
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />

        {/* =========================
            ADMIN
        ========================= */}

        <Route
          path="/admin"
          element={
            <AdminDashboard
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />

        <Route
          path="/admin/alternatif"
          element={
            <AlternatifAdmin
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />
        <Route
          path="/login"
          element={<Login />}
        />
        <Route
        path="/admin/kriteria"
        element={
          <KriteriaAdmin
            showSidebar={showSidebar}
            setShowSidebar={setShowSidebar}
          />
        }
      />
      <Route
          path="/admin/matriks"
          element={
            <MatriksKeputusan
              showSidebar={showSidebar}
              setShowSidebar={setShowSidebar}
            />
          }
        />
      <Route
        path="/admin/hasil"
        element={
          <HasilAdmin
            showSidebar={showSidebar}
            setShowSidebar={setShowSidebar}
          />
        }
      />
        <Route
        path="/admin/grafik"
        element={
          <GrafikAdmin
            showSidebar={showSidebar}
            setShowSidebar={setShowSidebar}
          />
        }
      />

      </Routes>

    </BrowserRouter>

  )
}

export default App