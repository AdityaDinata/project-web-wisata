import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

import {
  useEffect,
  useState
} from 'react'

function Hasil({
  showSidebar,
  setShowSidebar
}) {

  const [hasil, setHasil] = useState(null)

  useEffect(() => {

    fetch('http://localhost/backend/topsis.php')
      .then(res => res.json())
      .then(res => setHasil(res))

  }, [])

  if (!hasil) {
    return <h3 className="text-center mt-5">Loading...</h3>
  }

  return (

    <div style={{ display: 'flex' }}>

      {/* SIDEBAR */}
      <Sidebar
        show={showSidebar}
        setShow={setShowSidebar}
      />

      {/* CONTENT */}
      <div className="content-area">

        <Header />

        <div className="container-fluid mt-4">

          {/* ================================= */}
          {/* PEMBOBOTAN WP */}
          {/* ================================= */}

          <div className="card mb-4">

            <div className="card-header bg-dark text-white">
              <h5>
                Tahap Pembobotan Kriteria Menggunakan Metode WP
              </h5>
            </div>

            <div className="card-body">

              <table className="table table-bordered">

                <thead className="table-light">

                  <tr>
                    <th>Kriteria</th>
                    <th>C1</th>
                    <th>C2</th>
                    <th>C3</th>
                    <th>C4</th>
                    <th>C5</th>
                    <th>C6</th>
                  </tr>

                </thead>

                <tbody>

                  <tr>

                    <td>Bobot</td>

                    {hasil.bobotAwal.map((item, index) => (
                      <td key={index}>{item}</td>
                    ))}

                  </tr>

                  <tr>

                    <td>Normalisasi Bobot</td>

                    {hasil.bobotNormalisasi.map((item, index) => (
                      <td key={index}>{item}</td>
                    ))}

                  </tr>

                </tbody>

              </table>

            </div>

          </div>

          {/* ================================= */}
          {/* MATRKS KEPUTUSAN */}
          {/* ================================= */}

          <div className="card mb-4">

            <div className="card-header bg-primary text-white">
              <h5>
                Matriks Rating Kecocokan
              </h5>
            </div>

            <div className="card-body">

              <table className="table table-bordered">

                <thead className="table-light">

                  <tr>
                    <th>Alternatif</th>
                    <th>C1</th>
                    <th>C2</th>
                    <th>C3</th>
                    <th>C4</th>
                    <th>C5</th>
                    <th>C6</th>
                  </tr>

                </thead>

                <tbody>

                  {hasil.matriksKeputusan.map((item, index) => (

                    <tr key={index}>

                      <td>{item.nama}</td>

                      <td>{item.c1}</td>
                      <td>{item.c2}</td>
                      <td>{item.c3}</td>
                      <td>{item.c4}</td>
                      <td>{item.c5}</td>
                      <td>{item.c6}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* ================================= */}
          {/* NORMALISASI */}
          {/* ================================= */}

          <div className="card mb-4">

            <div className="card-header bg-success text-white">
              <h5>
                Matriks Keputusan Ternormalisasi
              </h5>
            </div>

            <div className="card-body">

              <table className="table table-bordered">

                <thead className="table-light">

                  <tr>
                    <th>Alternatif</th>
                    <th>C1</th>
                    <th>C2</th>
                    <th>C3</th>
                    <th>C4</th>
                    <th>C5</th>
                    <th>C6</th>
                  </tr>

                </thead>

                <tbody>

                  {hasil.normalisasi.map((item, index) => (

                    <tr key={index}>

                      <td>{item.nama}</td>

                      <td>{item.c1}</td>
                      <td>{item.c2}</td>
                      <td>{item.c3}</td>
                      <td>{item.c4}</td>
                      <td>{item.c5}</td>
                      <td>{item.c6}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* ================================= */}
          {/* TERBOBOT */}
          {/* ================================= */}

          <div className="card mb-4">

            <div className="card-header bg-warning">
              <h5>
                Matriks Keputusan Ternormalisasi Terbobot
              </h5>
            </div>

            <div className="card-body">

              <table className="table table-bordered">

                <thead className="table-light">

                  <tr>
                    <th>Alternatif</th>
                    <th>C1</th>
                    <th>C2</th>
                    <th>C3</th>
                    <th>C4</th>
                    <th>C5</th>
                    <th>C6</th>
                  </tr>

                </thead>

                <tbody>

                  {hasil.terbobot.map((item, index) => (

                    <tr key={index}>

                      <td>{item.nama}</td>

                      <td>{item.c1}</td>
                      <td>{item.c2}</td>
                      <td>{item.c3}</td>
                      <td>{item.c4}</td>
                      <td>{item.c5}</td>
                      <td>{item.c6}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* ================================= */}
          {/* SOLUSI IDEAL */}
          {/* ================================= */}

          <div className="card mb-4">

            <div className="card-header bg-info text-white">
              <h5>
                Solusi Ideal Positif dan Negatif
              </h5>
            </div>

            <div className="card-body">

              <table className="table table-bordered">

                <thead className="table-light">

                  <tr>
                    <th></th>
                    <th>C1</th>
                    <th>C2</th>
                    <th>C3</th>
                    <th>C4</th>
                    <th>C5</th>
                    <th>C6</th>
                  </tr>

                </thead>

                <tbody>

                  <tr>

                    <td>A+</td>

                    {hasil.aplus.map((item, index) => (
                      <td key={index}>{item}</td>
                    ))}

                  </tr>

                  <tr>

                    <td>A-</td>

                    {hasil.amin.map((item, index) => (
                      <td key={index}>{item}</td>
                    ))}

                  </tr>

                </tbody>

              </table>

            </div>

          </div>

          {/* ================================= */}
          {/* JARAK IDEAL */}
          {/* ================================= */}

          <div className="card mb-4">

            <div className="card-header bg-secondary text-white">
              <h5>
                Jarak Solusi Ideal
              </h5>
            </div>

            <div className="card-body">

              <table className="table table-bordered">

                <thead className="table-light">

                  <tr>
                    <th>Alternatif</th>
                    <th>D+</th>
                    <th>D-</th>
                  </tr>

                </thead>

                <tbody>

                  {hasil.jarak.map((item, index) => (

                    <tr key={index}>

                      <td>{item.nama}</td>

                      <td>{item.dplus}</td>
                      <td>{item.dmin}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* ================================= */}
          {/* PREFERENSI */}
          {/* ================================= */}

          <div className="card mb-4">

            <div className="card-header bg-dark text-white">
              <h5>
                Nilai Preferensi
              </h5>
            </div>

            <div className="card-body">

              <table className="table table-bordered">

                <thead className="table-light">

                  <tr>
                    <th>Alternatif</th>
                    <th>Nilai Preferensi</th>
                  </tr>

                </thead>

                <tbody>

                  {hasil.preferensi.map((item, index) => (

                    <tr key={index}>

                      <td>{item.nama}</td>
                      <td>{item.nilai}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* ================================= */}
          {/* RANKING */}
          {/* ================================= */}

          <div className="card mb-5">

            <div className="card-header bg-danger text-white">
              <h5>
                Ranking Alternatif Wisata
              </h5>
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

                  {hasil.ranking.map((item, index) => (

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

        </div>

      </div>

    </div>
  )
}

export default Hasil