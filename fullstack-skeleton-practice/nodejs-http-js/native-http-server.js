// Native Node.js HTTP server skeleton
// Use this only if the test skeleton does NOT use Express.
// Most project simulations use Express, but native HTTP helps you understand the core request/response flow.

const http = require('http')
const { URL } = require('url')

let vehicles = [
  { id: 1, brand: 'Toyota', model: 'Camry', status: 'available', year: 2024 },
  { id: 2, brand: 'Toyota', model: 'Yaris', status: 'maintenance', year: 2023 },
  { id: 3, brand: 'Honda', model: 'Civic', status: 'available', year: 2022 }
]

const PORT = 3000

const sendJson = (res, statusCode, data) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  })

  res.end(JSON.stringify(data))
}

const readBody = (req) => {
  return new Promise((resolve, reject) => {
    let body = ''

    req.on('data', (chunk) => {
      body += chunk.toString()
    })

    req.on('end', () => {
      if (!body) {
        resolve({})
        return
      }

      try {
        resolve(JSON.parse(body))
      } catch (error) {
        reject(new Error('Invalid JSON body'))
      }
    })

    req.on('error', reject)
  })
}

const server = http.createServer(async (req, res) => {
  try {
    // Handle CORS preflight for browser requests
    if (req.method === 'OPTIONS') {
      sendJson(res, 200, { message: 'OK' })
      return
    }

    const url = new URL(req.url, `http://${req.headers.host}`)
    const pathname = url.pathname
    const method = req.method

    // GET /health
    if (method === 'GET' && pathname === '/health') {
      sendJson(res, 200, { status: 'ok' })
      return
    }

    // GET /vehicles?status=available&brand=Toyota
    if (method === 'GET' && pathname === '/vehicles') {
      const status = url.searchParams.get('status')
      const brand = url.searchParams.get('brand')

      let result = vehicles

      if (status) {
        result = result.filter((vehicle) => vehicle.status === status)
      }

      if (brand) {
        result = result.filter((vehicle) => vehicle.brand === brand)
      }

      sendJson(res, 200, result)
      return
    }

    // GET /vehicles/:id, PUT /vehicles/:id, DELETE /vehicles/:id
    const vehicleIdMatch = pathname.match(/^\/vehicles\/(\d+)$/)

    if (vehicleIdMatch) {
      const id = Number(vehicleIdMatch[1])

      // GET /vehicles/:id
      if (method === 'GET') {
        const vehicle = vehicles.find((vehicle) => vehicle.id === id)

        if (!vehicle) {
          sendJson(res, 404, { message: 'Vehicle not found' })
          return
        }

        sendJson(res, 200, vehicle)
        return
      }

      // PUT /vehicles/:id
      if (method === 'PUT') {
        const body = await readBody(req)
        const vehicleIndex = vehicles.findIndex((vehicle) => vehicle.id === id)

        if (vehicleIndex === -1) {
          sendJson(res, 404, { message: 'Vehicle not found' })
          return
        }

        vehicles[vehicleIndex] = {
          ...vehicles[vehicleIndex],
          ...body,
          id
        }

        sendJson(res, 200, vehicles[vehicleIndex])
        return
      }

      // DELETE /vehicles/:id
      if (method === 'DELETE') {
        const vehicleIndex = vehicles.findIndex((vehicle) => vehicle.id === id)

        if (vehicleIndex === -1) {
          sendJson(res, 404, { message: 'Vehicle not found' })
          return
        }

        const deletedVehicle = vehicles.splice(vehicleIndex, 1)[0]
        sendJson(res, 200, { message: 'Deleted successfully', deletedVehicle })
        return
      }
    }

    // POST /vehicles
    if (method === 'POST' && pathname === '/vehicles') {
      const body = await readBody(req)
      const { brand, model, status, year } = body

      if (!brand || !model || !status) {
        sendJson(res, 400, { message: 'brand, model, and status are required' })
        return
      }

      const newVehicle = {
        id: vehicles.length > 0 ? Math.max(...vehicles.map((vehicle) => vehicle.id)) + 1 : 1,
        brand,
        model,
        status,
        year
      }

      vehicles.push(newVehicle)
      sendJson(res, 201, newVehicle)
      return
    }

    sendJson(res, 404, { message: 'Route not found' })
  } catch (error) {
    console.error(error)
    sendJson(res, 500, { message: error.message || 'Server error' })
  }
})

server.listen(PORT, () => {
  console.log(`Native HTTP server running on http://localhost:${PORT}`)
})
