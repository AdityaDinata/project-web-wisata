import {
  FaHome,
  FaDatabase,
  FaChartBar,
  FaCalculator,
  FaMapMarkedAlt,
  FaBars,
  FaSignOutAlt,
  FaTable
} from 'react-icons/fa'

import {
  Link,
  useLocation
} from 'react-router-dom'

export default function SidebarAdmin({
  show,
  setShow
}) {

  const location = useLocation()

  return (

    <>

      {/* TOGGLE BUTTON */}
      {!show && (
        <button
          className="toggle-btn"
          onClick={() => setShow(true)}
        >
          <FaBars />
        </button>
      )}

      {/* OVERLAY */}
      {show && (
        <div
          className="overlay"
          onClick={() => setShow(false)}
        ></div>
      )}

      {/* SIDEBAR */}
      <div className={show ? 'sidebar active' : 'sidebar'}>

        <div>

          <h3 className="sidebar-title">
            ADMIN PANEL
          </h3>

          {/* ADMIN */}
          <div className="menu-section">

            <p className="menu-heading">
              ADMIN
            </p>

            <Link
              to="/admin"
              className={
                location.pathname === '/admin'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaHome />
              <span>Beranda Admin</span>
            </Link>

          </div>

          {/* DATA MASTER */}
          <div className="menu-section">

            <p className="menu-heading">
              DATA MASTER
            </p>

            <Link
              to="/admin/alternatif"
              className={
                location.pathname === '/admin/alternatif'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaMapMarkedAlt />
              <span>Data Alternatif</span>
            </Link>

            <Link
              to="/admin/kriteria"
              className={
                location.pathname === '/admin/kriteria'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaDatabase />
              <span>Data Kriteria</span>
            </Link>

          </div>

          {/* PENILAIAN */}
          <div className="menu-section">

            <p className="menu-heading">
              PENILAIAN
            </p>

            <Link
              to="/admin/matriks"
              className={
                location.pathname === '/admin/matriks'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaTable />
              <span>Matriks Keputusan</span>
            </Link>

          </div>

          {/* PERHITUNGAN */}
          <div className="menu-section">

            <p className="menu-heading">
              PERHITUNGAN
            </p>

            <Link
              to="/admin/hasil"
              className={
                location.pathname === '/admin/hasil'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaCalculator />
              <span>Hasil Perhitungan</span>
            </Link>

          </div>

          {/* GRAFIK */}
          <div className="menu-section">

            <p className="menu-heading">
              VISUALISASI
            </p>

            <Link
              to="/admin/grafik"
              className={
                location.pathname === '/admin/grafik'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaChartBar />
              <span>Grafik Ranking</span>
            </Link>

          </div>

        </div>

        {/* LOGOUT */}
        <div className="sidebar-bottom">

          <Link
            to="/."
            className="menu-item"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </Link>

        </div>

      </div>

    </>
  )
}