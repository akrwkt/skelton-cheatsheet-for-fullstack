const express = require('express')
const cors = require('cors')
const pool = require('./db')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// GET list + optional query filter: /vehicles?status=available&brand=Toyota
app.get('/vehicles', async (req, res) => {
  try {
    const { status, brand } = req.query

    let query = `
      SELECT
        v.id,
        v.brand,
        v.model,
        v.status,
        v.year,
        v.branch_id,
        b.name AS branch_name
      FROM vehicles v
      LEFT JOIN branches b ON v.branch_id = b.id
      WHERE 1 = 1
    `

    const values = []

    if (status) {
      values.push(status)
      query += ` AND v.status = $${values.length}`
    }

    if (brand) {
      values.push(brand)
      query += ` AND v.brand = $${values.length}`
    }

    query += ' ORDER BY v.id ASC'

    const result = await pool.query(query, values)
    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// GET by id
app.get('/vehicles/:id', async (req, res) => {
  try {
    const { id } = req.params

    if (isNaN(Number(id))) {
      return res.status(400).json({ message: 'Invalid vehicle id' })
    }

    const result = await pool.query(
      'SELECT * FROM vehicles WHERE id = $1',
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Vehicle not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// POST create
app.post('/vehicles', async (req, res) => {
  try {
    const { brand, model, status, year, branch_id } = req.body

    if (!brand || !model || !status) {
      return res.status(400).json({ message: 'brand, model, and status are required' })
    }

    const result = await pool.query(
      `
      INSERT INTO vehicles (brand, model, status, year, branch_id)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [brand, model, status, year, branch_id]
    )

    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// PUT update full record
app.put('/vehicles/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { brand, model, status, year, branch_id } = req.body

    if (isNaN(Number(id))) {
      return res.status(400).json({ message: 'Invalid vehicle id' })
    }

    if (!brand || !model || !status) {
      return res.status(400).json({ message: 'brand, model, and status are required' })
    }

    const result = await pool.query(
      `
      UPDATE vehicles
      SET brand = $1,
          model = $2,
          status = $3,
          year = $4,
          branch_id = $5
      WHERE id = $6
      RETURNING *
      `,
      [brand, model, status, year, branch_id, id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Vehicle not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// PUT update status only
app.put('/vehicles/:id/status', async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    if (isNaN(Number(id))) {
      return res.status(400).json({ message: 'Invalid vehicle id' })
    }

    if (!status) {
      return res.status(400).json({ message: 'status is required' })
    }

    const result = await pool.query(
      `
      UPDATE vehicles
      SET status = $1
      WHERE id = $2
      RETURNING *
      `,
      [status, id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Vehicle not found' })
    }

    res.json(result.rows[0])
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// DELETE
app.delete('/vehicles/:id', async (req, res) => {
  try {
    const { id } = req.params

    if (isNaN(Number(id))) {
      return res.status(400).json({ message: 'Invalid vehicle id' })
    }

    const result = await pool.query(
      `
      DELETE FROM vehicles
      WHERE id = $1
      RETURNING *
      `,
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Vehicle not found' })
    }

    res.json({ message: 'Deleted successfully', deletedVehicle: result.rows[0] })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

// Summary by status
app.get('/vehicles-summary/status', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT status, COUNT(*) AS total
      FROM vehicles
      GROUP BY status
      ORDER BY status
    `)

    res.json(result.rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Server error' })
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
