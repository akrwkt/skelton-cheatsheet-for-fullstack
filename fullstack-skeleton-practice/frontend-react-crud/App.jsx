import { useEffect, useState } from 'react'

const API_BASE_URL = 'http://localhost:3000'

function App() {
  const [vehicles, setVehicles] = useState([])
  const [summary, setSummary] = useState([])
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    brand: '',
    model: '',
    status: '',
    year: '',
    branch_id: ''
  })

  const fetchVehicles = async (status = statusFilter) => {
    try {
      setLoading(true)
      setError('')

      let url = `${API_BASE_URL}/vehicles`
      if (status) {
        url += `?status=${status}`
      }

      const response = await fetch(url)
      if (!response.ok) {
        throw new Error('Failed to fetch vehicles')
      }

      const data = await response.json()
      setVehicles(data)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchSummary = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/vehicles-summary/status`)
      if (!response.ok) {
        throw new Error('Failed to fetch summary')
      }

      const data = await response.json()
      setSummary(data)
    } catch (error) {
      setError(error.message)
    }
  }

  useEffect(() => {
    fetchVehicles()
    fetchSummary()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm({
      ...form,
      [name]: value
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    await fetch(`${API_BASE_URL}/vehicles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...form,
        year: Number(form.year),
        branch_id: Number(form.branch_id)
      })
    })

    setForm({
      brand: '',
      model: '',
      status: '',
      year: '',
      branch_id: ''
    })

    fetchVehicles()
    fetchSummary()
  }

  const handleUpdateStatus = async (id, status) => {
    await fetch(`${API_BASE_URL}/vehicles/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status })
    })

    fetchVehicles()
    fetchSummary()
  }

  const handleDelete = async (id) => {
    await fetch(`${API_BASE_URL}/vehicles/${id}`, {
      method: 'DELETE'
    })

    fetchVehicles()
    fetchSummary()
  }

  return (
    <div>
      <h1>Vehicle Dashboard</h1>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      <h2>Add Vehicle</h2>
      <form onSubmit={handleSubmit}>
        <input name="brand" placeholder="Brand" value={form.brand} onChange={handleChange} />
        <input name="model" placeholder="Model" value={form.model} onChange={handleChange} />
        <input name="status" placeholder="Status" value={form.status} onChange={handleChange} />
        <input name="year" placeholder="Year" value={form.year} onChange={handleChange} />
        <input name="branch_id" placeholder="Branch ID" value={form.branch_id} onChange={handleChange} />
        <button type="submit">Add</button>
      </form>

      <h2>Filter</h2>
      <select
        value={statusFilter}
        onChange={(event) => {
          const value = event.target.value
          setStatusFilter(value)
          fetchVehicles(value)
        }}
      >
        <option value="">All</option>
        <option value="available">available</option>
        <option value="maintenance">maintenance</option>
        <option value="sold">sold</option>
      </select>

      <h2>Summary by Status</h2>
      {summary.map((item) => (
        <div key={item.status}>
          {item.status}: {item.total}
        </div>
      ))}

      <h2>Vehicles</h2>
      {vehicles.map((vehicle) => (
        <div key={vehicle.id}>
          <strong>{vehicle.brand} {vehicle.model}</strong>
          <p>Status: {vehicle.status}</p>
          <p>Year: {vehicle.year}</p>
          <p>Branch: {vehicle.branch_name}</p>

          <button onClick={() => handleUpdateStatus(vehicle.id, 'available')}>
            Set Available
          </button>

          <button onClick={() => handleUpdateStatus(vehicle.id, 'maintenance')}>
            Set Maintenance
          </button>

          <button onClick={() => handleDelete(vehicle.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}

export default App
