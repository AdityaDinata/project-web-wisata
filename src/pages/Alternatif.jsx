
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

import {
  useEffect,
  useState
} from 'react'

function Alternatif({
  showSidebar,
  setShowSidebar
}) {

  const [data, setData] = useState([])

  useEffect(() => {

    fetch('http://localhost/backend/alternatif.php')
      .then(res => res.json())
      .then(res => setData(res))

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

          <div className="card shadow-sm border-0">

            {/* HEADER */}
            <div className="card-header bg-dark text-white">

              <h5 className="mb-0">
                Data Objek Wisata Kutai Barat
              </h5>

            </div>

            {/* BODY */}
            <div className="card-body">

              <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                  <thead className="table-light text-center">

                    <tr>

                      <th>No</th>

                      <th>Nama Wisata</th>

                      <th>Jarak</th>

                      <th>Harga Tiket</th>

                      <th>Fasilitas</th>

                      <th>Waktu Kunjungan</th>

                      <th>Aksesibilitas</th>

                      <th>Kualitas Signal</th>

                    </tr>

                  </thead>

                  <tbody>

                    {data.map((item, index) => (

                      <tr key={index}>

                        <td className="text-center">
                          {index + 1}
                        </td>

                        <td>
                          {item.nama}
                        </td>

                        <td>
                          {item.jarak}
                        </td>

                        <td>
                          {item.harga_tiket}
                        </td>

                        <td>
                          {item.fasilitas}
                        </td>

                        <td>
                          {item.waktu_kunjungan}
                        </td>

                        <td>
                          {item.aksesibilitas}
                        </td>

                        <td className="text-center">
                          {item.kualitas_signal}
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

export default Alternatif

