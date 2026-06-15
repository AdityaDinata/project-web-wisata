import Header from '../../components/Header'
import SidebarAdmin from '../../components/sidebarAdmin'

import {
  useEffect,
  useState
} from 'react'

export default function MatriksKeputusan({
  showSidebar,
  setShowSidebar
}) {

  const [data, setData] = useState([])
  const [alternatif, setAlternatif] = useState([])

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

  const ratingOptions = [
    { value: '1', label: '1 - Rendah' },
    { value: '2', label: '2 - Cukup' },
    { value: '3', label: '3 - Baik' },
    { value: '4', label: '4 - Sangat Baik' }
  ]

  const getPenilaian = () => {
    fetch('http://localhost/backend/admin/penilaian.php')
      .then(res => res.json())
      .then(res => setData(res))
  }

  const getAlternatif = () => {
    fetch('http://localhost/backend/alternatif.php')
      .then(res => res.json())
      .then(res => setAlternatif(res))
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

  const handleSubmit = (e) => {
    e.preventDefault()

    const url = editMode
      ? 'http://localhost/backend/admin/update_penilaian.php'
      : 'http://localhost/backend/admin/tambah_penilaian.php'

    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(() => {
        getPenilaian()
        resetForm()
      })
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

  const handleDelete = (id) => {
    if (window.confirm('Yakin ingin menghapus data ini?')) {
      fetch(`http://localhost/backend/admin/hapus_penilaian.php?id=${id}`)
        .then(res => res.json())
        .then(() => getPenilaian())
    }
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

  return (

    <div style={{ display: 'flex' }}>

      <SidebarAdmin
        show={showSidebar}
        setShow={setShowSidebar}
      />

      <div className="content-area">

        <Header />

        <div className="container-fluid mt-4">

          <div className="card shadow-sm border-0 mb-4">

            <div className="card-header bg-dark text-white">
              <h5 className="mb-0">
                Form Matriks Keputusan
              </h5>
            </div>

            <div className="card-body">

              <div className="alert alert-info">
                <strong>Keterangan Rating:</strong>
                <br />
                1 = Rendah, 2 = Cukup, 3 = Baik, 4 = Sangat Baik
              </div>

              <form onSubmit={handleSubmit}>

                <div className="row">

                  <div className="col-md-4 mb-3">
                    <label className="form-label">
                      Alternatif
                    </label>

                    <select
                      name="id_alternatif"
                      className="form-select"
                      value={form.id_alternatif}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Pilih Alternatif
                      </option>

                      {alternatif.map(item => (
                        <option
                          key={item.id}
                          value={item.id}
                        >
                          {item.nama}
                        </option>
                      ))}
                    </select>
                  </div>

                  {['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].map((c) => (
                    <div
                      className="col-md-2 mb-3"
                      key={c}
                    >
                      <label className="form-label text-uppercase">
                        {c}
                      </label>

                      <select
                        name={c}
                        className="form-select"
                        value={form[c]}
                        onChange={handleChange}
                        required
                      >
                        <option value="">
                          Pilih Rating
                        </option>

                        {ratingOptions.map(option => (
                          <option
                            key={option.value}
                            value={option.value}
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}

                </div>

                <button
                  type="submit"
                  className={editMode ? 'btn btn-warning me-2' : 'btn btn-primary me-2'}
                >
                  {editMode ? 'Update' : 'Tambah'}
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

          <div className="card shadow-sm border-0">

            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">
                Data Matriks Keputusan
              </h5>
            </div>

            <div className="card-body">

              <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                  <thead className="table-light text-center">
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

                    {data.map((item, index) => (

                      <tr key={item.id}>

                        <td className="text-center">
                          {index + 1}
                        </td>

                        <td>
                          {item.nama_alternatif}
                        </td>

                        <td className="text-center">{item.c1}</td>
                        <td className="text-center">{item.c2}</td>
                        <td className="text-center">{item.c3}</td>
                        <td className="text-center">{item.c4}</td>
                        <td className="text-center">{item.c5}</td>
                        <td className="text-center">{item.c6}</td>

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