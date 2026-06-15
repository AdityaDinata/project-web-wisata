import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

import {
  useEffect,
  useState
} from 'react'

function Kriteria({
  showSidebar,
  setShowSidebar
}) {

  const [kriteria, setKriteria] = useState([])
  const [sub, setSub] = useState([])

  useEffect(() => {

    fetch('http://localhost/backend/kriteria.php')
      .then(res => res.json())
      .then(res => setKriteria(res))

    fetch('http://localhost/backend/subkriteria.php')
      .then(res => res.json())
      .then(res => setSub(res))

  }, [])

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

          {/* ======================= */}
          {/* DATA KRITERIA */}
          {/* ======================= */}

          <div className="card shadow-sm border-0 mb-4">

            <div className="card-header bg-dark text-white">

              <h5 className="mb-0">
                Data Kriteria
              </h5>

            </div>

            <div className="card-body">

              <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                  <thead className="table-light text-center">

                    <tr>

                      <th>No</th>

                      <th>Kode</th>

                      <th>Kriteria</th>

                      <th>Bobot</th>

                      <th>Jenis</th>

                    </tr>

                  </thead>

                  <tbody>

                    {kriteria.map((item, index) => (

                      <tr key={index}>

                        <td className="text-center">
                          {index + 1}
                        </td>

                        <td className="text-center">
                          {item.kode}
                        </td>

                        <td>
                          {item.nama}
                        </td>

                        <td className="text-center">
                          {item.bobot}
                        </td>

                        <td className="text-center text-capitalize">
                          {item.jenis}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

          {/* ======================= */}
          {/* DATA SUB KRITERIA */}
          {/* ======================= */}

          <div className="card shadow-sm border-0">

            <div className="card-header bg-primary text-white">

              <h5 className="mb-0">
                Data Sub Kriteria
              </h5>

            </div>

            <div className="card-body">

              <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                  <thead className="table-light text-center">

                    <tr>

                      <th>No</th>

                      <th>Kode Kriteria</th>

                      <th>Sub Kriteria</th>

                      <th>Keterangan</th>

                      <th>Nilai</th>

                    </tr>

                  </thead>

                  <tbody>

                    {sub.map((item, index) => (

                      <tr key={index}>

                        <td className="text-center">
                          {index + 1}
                        </td>

                        <td className="text-center">
                          {item.kode_kriteria}
                        </td>

                        <td>
                          {item.subkriteria}
                        </td>

                        <td>
                          {item.keterangan}
                        </td>

                        <td className="text-center">
                          {item.nilai}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Kriteria