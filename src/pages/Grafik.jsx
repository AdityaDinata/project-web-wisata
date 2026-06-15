import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js'

import { Bar } from 'react-chartjs-2'

import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

import {
  useEffect,
  useState
} from 'react'

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
)

function Grafik({
  showSidebar,
  setShowSidebar
}) {

  const [chartData, setChartData] = useState({
    labels: [],
    datasets: []
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    fetch('http://localhost/backend/topsis.php')
      .then(res => res.json())
      .then(res => {

        const labels = res.ranking.map(item => item.nama)

        const nilai = res.ranking.map(item => item.nilai)

        setChartData({

          labels: labels,

          datasets: [
            {
              label: 'Nilai Preferensi',

              data: nilai,

              backgroundColor: [
                '#2563eb',
                '#16a34a',
                '#f59e0b',
                '#dc2626',
                '#7c3aed',
                '#0891b2',
                '#ea580c',
                '#4f46e5',
                '#0f766e',
                '#be123c'
              ],

              borderRadius: 8,

              borderSkipped: false
            }
          ]
        })

        setLoading(false)

      })

  }, [])

  const options = {

    responsive: true,

    plugins: {

      legend: {
        display: true,
        position: 'top'
      },

      tooltip: {
        enabled: true
      }
    },

    scales: {

      y: {

        beginAtZero: true,

        max: 1,

        ticks: {
          stepSize: 0.1
        }
      }
    }
  }

  if (loading) {
    return (
      <h4 className="text-center mt-5">
        Loading Grafik...
      </h4>
    )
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

          <div className="card shadow-sm border-0">

            <div className="card-header bg-dark text-white">

              <h5 className="mb-0">
                Grafik Ranking Wisata
              </h5>

            </div>

            <div className="card-body">

              <Bar
                data={chartData}
                options={options}
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Grafik