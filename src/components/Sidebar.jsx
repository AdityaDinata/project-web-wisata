import {
  FaHome,
  FaDatabase,
  FaChartBar,
  FaCalculator,
  FaMapMarkedAlt,
  FaBars,
  FaSlidersH,
  FaSignInAlt
} from 'react-icons/fa'
import { FaUserShield } from 'react-icons/fa'
import {
  Link,
  useLocation
} from 'react-router-dom'

export default function Sidebar({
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

        {/* TOP */}
        <div>

          <h3 className="sidebar-title">
            SPK WISATA
          </h3>

          {/* BERANDA */}
          <div className="menu-section">

            <p className="menu-heading">
              USER
            </p>

            <Link
              to="/"
              className={
                location.pathname === '/'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaHome />
              <span>Beranda</span>
            </Link>

          </div>

          {/* DATA MASTER */}
          <div className="menu-section">

            <p className="menu-heading">
              DATA MASTER
            </p>

            <Link
              to="/alternatif"
              className={
                location.pathname === '/alternatif'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaMapMarkedAlt />
              <span>Alternatif</span>
            </Link>

            <Link
              to="/kriteria"
              className={
                location.pathname === '/kriteria'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaDatabase />
              <span>Kriteria</span>
            </Link>

          </div>

          {/* PREFERENSI USER */}
          <div className="menu-section">

            <p className="menu-heading">
              PREFERENSI USER
            </p>

            <Link
              to="/preferensi"
              className={
                location.pathname === '/preferensi'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaSlidersH />
              <span>Simulasi Preferensi</span>
            </Link>

          </div>

          {/* HASIL */}
          <div className="menu-section">

            <p className="menu-heading">
              PERHITUNGAN
            </p>

            <Link
              to="/hasil"
              className={
                location.pathname === '/hasil'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaCalculator />
              <span>Hasil Rekomendasi</span>
            </Link>

          </div>

          {/* GRAFIK */}
          <div className="menu-section">

            <p className="menu-heading">
              VISUALISASI
            </p>

            <Link
              to="/grafik"
              className={
                location.pathname === '/grafik'
                  ? 'menu-item active'
                  : 'menu-item'
              }
            >
              <FaChartBar />
              <span>Grafik</span>
            </Link>

          </div>

        </div>

        {/* LOGIN BAWAH */}
        <div className="sidebar-bottom">

          <Link
            to="/login"
            className={
              location.pathname === '/login'
                ? 'menu-item active'
                : 'menu-item'
            }
          >
            <FaSignInAlt />
            <span>Login Admin</span>
          </Link>

        </div>

      </div>

    </>
  )
}