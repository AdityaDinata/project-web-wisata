import Header from '../../components/Header'
import SidebarAdmin from '../../components/sidebarAdmin'

import {
  useEffect,
  useState
} from 'react'

function AlternatifAdmin({
  showSidebar,
  setShowSidebar
}) {

  const [data, setData] = useState([])

  const [form, setForm] = useState({
    id: '',
    nama: '',
    jarak: '',
    harga_tiket: '',
    fasilitas: '',
    waktu_kunjungan: '',
    aksesibilitas: '',
    kualitas_signal: ''
  })

  const [editMode, setEditMode] = useState(false)

  // =========================
  // GET DATA
  // =========================

  const getData = () => {

    fetch('http://localhost/backend/admin/alternatif.php')
      .then(res => res.json())
      .then(res => setData(res))

  }

  useEffect(() => {
    getData()
  }, [])

  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    })

  }

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault()

    const url = editMode
      ? 'http://localhost/backend/admin/update_alternatif.php'
      : 'http://localhost/backend/admin/tambah_alternatif.php'

    await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form)
    })

    setForm({
      id: '',
      nama: '',
      jarak: '',
      harga_tiket: '',
      fasilitas: '',
      waktu_kunjungan: '',
      aksesibilitas: '',
      kualitas_signal: ''
    })

    setEditMode(false)

    getData()

  }

  // =========================
  // EDIT
  // =========================

  const handleEdit = (item) => {

    setForm(item)

    setEditMode(true)

  }

  // =========================
  // DELETE
  // =========================

  const handleDelete = async (id) => {

    if (!window.confirm('Yakin hapus data?')) {
      return
    }

    await fetch(
      `http://localhost/backend/admin/hapus_alternatif.php?id=${id}`
    )

    getData()

  }

  return (

    <div style={{ display: 'flex' }}>

      <SidebarAdmin
        show={showSidebar}
        setShow={setShowSidebar}
      />

      <div className="content-area">

        <Header />

        <div className="container-fluid mt-4">

          {/* FORM */}

          <div className="card shadow-sm border-0 mb-4">

            <div className="card-header bg-primary text-white">

              <h5 className="mb-0">

                {editMode
                  ? 'Edit Data Alternatif'
                  : 'Tambah Data Alternatif'}

              </h5>

            </div>

            <div className="card-body">

              <form onSubmit={handleSubmit}>

                <div className="row">

                  <div className="col-md-6 mb-3">

                    <label>Nama Wisata</label>

                    <input
                      type="text"
                      name="nama"
                      className="form-control"
                      value={form.nama}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Jarak</label>

                    <input
                      type="text"
                      name="jarak"
                      className="form-control"
                      value={form.jarak}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Harga Tiket</label>

                    <input
                      type="text"
                      name="harga_tiket"
                      className="form-control"
                      value={form.harga_tiket}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Fasilitas</label>

                    <textarea
                      name="fasilitas"
                      className="form-control"
                      value={form.fasilitas}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Waktu Kunjungan</label>

                    <input
                      type="text"
                      name="waktu_kunjungan"
                      className="form-control"
                      value={form.waktu_kunjungan}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Aksesibilitas</label>

                    <textarea
                      name="aksesibilitas"
                      className="form-control"
                      value={form.aksesibilitas}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="col-md-6 mb-3">

                    <label>Kualitas Signal</label>

                    <input
                      type="text"
                      name="kualitas_signal"
                      className="form-control"
                      value={form.kualitas_signal}
                      onChange={handleChange}
                      required
                    />

                  </div>

                </div>

                <button
                  className={
                    editMode
                      ? 'btn btn-warning'
                      : 'btn btn-success'
                  }
                >

                  {editMode
                    ? 'Update Data'
                    : 'Tambah Data'}

                </button>

              </form>

            </div>

          </div>

          {/* TABLE */}

          <div className="card shadow-sm border-0">

            <div className="card-header bg-dark text-white">

              <h5 className="mb-0">
                Data Alternatif Wisata
              </h5>

            </div>

            <div className="card-body">

              <div className="table-responsive">

                <table className="table table-bordered table-hover">

                  <thead className="table-light text-center">

                    <tr>

                      <th>No</th>
                      <th>Nama</th>
                      <th>Jarak</th>
                      <th>Harga Tiket</th>
                      <th>Aksi</th>

                    </tr>

                  </thead>

                  <tbody>

                    {data.map((item, index) => (

                      <tr key={index}>

                        <td className="text-center">
                          {index + 1}
                        </td>

                        <td>{item.nama}</td>

                        <td>{item.jarak}</td>

                        <td>{item.harga_tiket}</td>

                        <td className="text-center">

                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(item.id)}
                          >
                            Hapus
                          </button>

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

export default AlternatifAdmin