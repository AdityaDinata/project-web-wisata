import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

import { useState } from 'react'

const daftarWisata = [
  { nama: 'Air Terjun Mapan', lat: -0.175174, lon: 115.624657 },
  { nama: 'Danau Aco', lat: -0.164023, lon: 115.543766 },
  { nama: 'Air Terjun Tabalas', lat: -0.171961, lon: 115.567879 },
  { nama: 'Air Terjun Geronggong', lat: -0.307853, lon: 115.643215 },
  { nama: 'Gunung S', lat: -0.127633, lon: 115.456829 },
  { nama: 'Danau Beluq', lat: -0.320169, lon: 115.512582 },
  { nama: 'Rajaq Kenohan Lewai Langit', lat: -0.496821, lon: 116.183945 },
  { nama: 'Bumi Perkemahan Batuq Bura', lat: -0.128990, lon: 115.426640 },
  { nama: 'Lamin Mancong', lat: -0.533802, lon: 116.076145 },
  { nama: 'Kolam Renang TKP 99', lat: -0.214503, lon: 115.740791 }
]

function hitungJarak(lat1, lon1, lat2, lon2) {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function konversiJarakKeC1(jarak) {
  if (jarak <= 25) return 1
  if (jarak <= 50) return 2
  if (jarak <= 75) return 3
  return 4
}

function Preferensi({
  showSidebar,
  setShowSidebar
}) {
  const [preferensi, setPreferensi] = useState({
    c2: '',
    c3: '',
    c4: '',
    c5: '',
    c6: ''
  })

  const [lokasiUser, setLokasiUser] = useState(null)
  const [jarakWisata, setJarakWisata] = useState([])
  const [hasil, setHasil] = useState(null)

  const handleChange = (e) => {
    setPreferensi({
      ...preferensi,
      [e.target.name]: e.target.value
    })
  }

  const ambilLokasiSaatIni = () => {
    if (!navigator.geolocation) {
      alert('Browser tidak mendukung fitur lokasi')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude
        const lon = position.coords.longitude

        setLokasiUser({ lat, lon })

        const dataJarak = daftarWisata.map(wisata => {
          const jarak = hitungJarak(lat, lon, wisata.lat, wisata.lon)

          return {
            nama: wisata.nama,
            jarak: jarak,
            c1: konversiJarakKeC1(jarak)
          }
        })

        dataJarak.sort((a, b) => a.jarak - b.jarak)

        setJarakWisata(dataJarak)
      },
      () => {
        alert('Gagal mengambil lokasi. Izinkan akses lokasi terlebih dahulu.')
      }
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!lokasiUser || jarakWisata.length === 0) {
      alert('Ambil lokasi saat ini terlebih dahulu')
      return
    }

    if (
      !preferensi.c2 ||
      !preferensi.c3 ||
      !preferensi.c4 ||
      !preferensi.c5 ||
      !preferensi.c6
    ) {
      alert('Lengkapi semua preferensi terlebih dahulu')
      return
    }

    const dataKirim = {
      c2: preferensi.c2,
      c3: preferensi.c3,
      c4: preferensi.c4,
      c5: preferensi.c5,
      c6: preferensi.c6,
      lokasiUser: lokasiUser,
      jarakWisata: jarakWisata
    }

    fetch('http://localhost/backend/preferensi.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(dataKirim)
    })
      .then(res => res.json())
      .then(res => {
        setHasil(res)
        console.log(res)
      })
      .catch(err => console.log(err))
  }

  return (
    <div style={{ display: 'flex' }}>

      <Sidebar
        show={showSidebar}
        setShow={setShowSidebar}
      />

      <div className="content-area" style={{ flex: 1 }}>

        <Header />

        <div className="container mt-4">

          <div className="card shadow">

            <div className="card-header bg-dark text-white">
              <h5>Simulasi Preferensi Wisata</h5>
            </div>

            <div className="card-body">

              <form onSubmit={handleSubmit}>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label>Lokasi Saat Ini</label>

                    <button
                      type="button"
                      className="btn btn-success w-100"
                      onClick={ambilLokasiSaatIni}
                    >
                      Ambil Lokasi Saat Ini
                    </button>

                    {lokasiUser && (
                      <small className="d-block mt-2">
                        Latitude: {lokasiUser.lat} <br />
                        Longitude: {lokasiUser.lon}
                      </small>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Budget tiket masuk?</label>
                    <select
                      name="c2"
                      className="form-control"
                      value={preferensi.c2}
                      onChange={handleChange}
                    >
                      <option value="">-- Pilih --</option>
                      <option value="1">Sangat murah / gratis</option>
                      <option value="2">Murah</option>
                      <option value="3">Agak mahal</option>
                      <option value="4">Tidak masalah mahal</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Kualitas signal?</label>
                    <select
                      name="c3"
                      className="form-control"
                      value={preferensi.c3}
                      onChange={handleChange}
                    >
                      <option value="">-- Pilih --</option>
                      <option value="4">Sangat bagus</option>
                      <option value="3">Cukup bagus</option>
                      <option value="2">Kurang bagus</option>
                      <option value="1">Tidak ada signal</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Fasilitas?</label>
                    <select
                      name="c4"
                      className="form-control"
                      value={preferensi.c4}
                      onChange={handleChange}
                    >
                      <option value="">-- Pilih --</option>
                      <option value="4">Sangat lengkap</option>
                      <option value="3">Lengkap</option>
                      <option value="2">Cukup</option>
                      <option value="1">Minim</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Kondisi jalan?</label>
                    <select
                      name="c5"
                      className="form-control"
                      value={preferensi.c5}
                      onChange={handleChange}
                    >
                      <option value="">-- Pilih --</option>
                      <option value="4">Sangat mudah</option>
                      <option value="3">Mudah</option>
                      <option value="2">Lumayan</option>
                      <option value="1">Sulit</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Jam operasional?</label>
                    <select
                      name="c6"
                      className="form-control"
                      value={preferensi.c6}
                      onChange={handleChange}
                    >
                      <option value="">-- Pilih --</option>
                      <option value="4">Sangat lama</option>
                      <option value="3">Lama</option>
                      <option value="2">Terbatas</option>
                      <option value="1">Sangat terbatas</option>
                    </select>
                  </div>

                </div>

                <button className="btn btn-primary mt-3">
                  Proses Rekomendasi
                </button>

              </form>

              {jarakWisata.length > 0 && (
                <div className="mt-4">
                  <h6>Jarak dari Lokasi Saat Ini</h6>

                  <table className="table table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th>No</th>
                        <th>Objek Wisata</th>
                        <th>Jarak</th>
                        <th>Nilai C1</th>
                      </tr>
                    </thead>

                    <tbody>
                      {jarakWisata.map((item, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{item.nama}</td>
                          <td>{item.jarak.toFixed(2)} km</td>
                          <td>{item.c1}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

            </div>

          </div>

          {hasil && (
            <div className="card mt-4">

              <div className="card-header bg-success text-white">
                <h5>Hasil Rekomendasi</h5>
              </div>

              <div className="card-body">

                <table className="table table-bordered">

                  <thead className="table-light">
                    <tr>
                      <th>Ranking</th>
                      <th>Nama Wisata</th>
                      <th>Nilai</th>
                    </tr>
                  </thead>

                  <tbody>
                    {hasil.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.nama}</td>
                        <td>{item.nilai}</td>
                      </tr>
                    ))}
                  </tbody>

                </table>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  )
}

export default Preferensi