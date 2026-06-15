import { useEffect, useState } from 'react'
import SidebarAdmin from '../components/SidebarAdmin'
import Header from '../components/Header'

export default function Penilaian({
  showSidebar,
  setShowSidebar
}) {

  const [dataPenilaian, setDataPenilaian] = useState([])
  const [dataAlternatif, setDataAlternatif] = useState([])

  const [form, setForm] = useState({
    id: '',
    id_alternatif: '',
    c1: '',
    c2: '',
    c3: '',
    c4: '',
    c5: '',
    c6: ''
  })

  const [editMode, setEditMode] = useState(false)

  const url = 'http://localhost/plugin3/backend/admin'

  const getPenilaian = async () => {
    const response = await fetch(`${url}/penilaian.php`)
    const result = await response.json()
    setDataPenilaian(result)
  }

  const getAlternatif = async () => {
    const response = await fetch(`${url}/alternatif.php`)
    const result = await response.json()
    setDataAlternatif(result)
  }

  useEffect(() => {
    getPenilaian()
    getAlternatif()
  }, [])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const resetForm = () => {
    setForm({
      id: '',
      id_alternatif: '',
      c1: '',
      c2: '',
      c3: '',
      c4: '',
      c5: '',
      c6: ''
    })

    setEditMode(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const endpoint = editMode
      ? `${url}/update_penilaian.php`
      : `${url}/tambah_penilaian.php`

    await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form)
    })

    resetForm()
    getPenilaian()
  }

  const handleEdit = (item) => {
    setForm({
      id: item.id,
      id_alternatif: item.id_alternatif,
      c1: item.c1,
      c2: item.c2,
      c3: item.c3,
      c4: item.c4,
      c5: item.c5,
      c6: item.c6
    })

    setEditMode(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus data ini?')) {
      await fetch(`${url}/hapus_penilaian.php?id=${id}`)
      getPenilaian()
    }
  }

  return (
    <div style={{ display: 'flex' }}>

      <SidebarAdmin
        show={showSidebar}
        setShow={setShowSidebar}
      />

      <div className="content-area">

        <Header />

        <div className="container mt-4">

          <h3 className="mb-3">
            Data Penilaian / Matriks Keputusan
          </h3>

          <div className="card mb-4">
            <div className="card-body">

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">
                    Alternatif
                  </label>

                  <select
                    name="id_alternatif"
                    className="form-control"
                    value={form.id_alternatif}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Pilih Alternatif
                    </option>

                    {dataAlternatif.map((item) => (
                      <option
                        key={item.id}
                        value={item.id}
                      >
                        {item.nama}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="row">

                  <div className="col-md-2 mb-3">
                    <label className="form-label">C1</label>
                    <input
                      type="number"
                      name="c1"
                      className="form-control"
                      value={form.c1}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-2 mb-3">
                    <label className="form-label">C2</label>
                    <input
                      type="number"
                      name="c2"
                      className="form-control"
                      value={form.c2}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-2 mb-3">
                    <label className="form-label">C3</label>
                    <input
                      type="number"
                      name="c3"
                      className="form-control"
                      value={form.c3}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-2 mb-3">
                    <label className="form-label">C4</label>
                    <input
                      type="number"
                      name="c4"
                      className="form-control"
                      value={form.c4}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-2 mb-3">
                    <label className="form-label">C5</label>
                    <input
                      type="number"
                      name="c5"
                      className="form-control"
                      value={form.c5}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="col-md-2 mb-3">
                    <label className="form-label">C6</label>
                    <input
                      type="number"
                      name="c6"
                      className="form-control"
                      value={form.c6}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className={editMode ? 'btn btn-warning me-2' : 'btn btn-primary me-2'}
                >
                  {editMode ? 'Update Data' : 'Tambah Data'}
                </button>

                {editMode && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={resetForm}
                  >
                    Batal
                  </button>
                )}

              </form>

            </div>
          </div>

          <div className="card">
            <div className="card-body table-responsive">

              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Alternatif</th>
                    <th>C1</th>
                    <th>C2</th>
                    <th>C3</th>
                    <th>C4</th>
                    <th>C5</th>
                    <th>C6</th>
                    <th>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {dataPenilaian.length > 0 ? (
                    dataPenilaian.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>{item.nama_alternatif}</td>
                        <td>{item.c1}</td>
                        <td>{item.c2}</td>
                        <td>{item.c3}</td>
                        <td>{item.c4}</td>
                        <td>{item.c5}</td>
                        <td>{item.c6}</td>
                        <td>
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
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="text-center">
                        Data belum tersedia
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>

            </div>
          </div>

        </div>

      </div>

    </div>
  )
}