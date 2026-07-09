// JavaScript data operation cheat sheet
// Python mental model:
// for item in items        -> for (const item of items)
// [x.name for x in xs]     -> xs.map((x) => x.name)
// [x for x in xs if cond]  -> xs.filter((x) => cond)
// next(..., None)          -> xs.find((x) => cond)
// any(...)                 -> xs.some((x) => cond)
// all(...)                 -> xs.every((x) => cond)
// count/group dict         -> xs.reduce(...)

const vehicles = [
  { id: 1, brand: 'Toyota', model: 'Camry', status: 'available', year: 2024, branch_id: 1 },
  { id: 2, brand: 'Toyota', model: 'Yaris', status: 'maintenance', year: 2023, branch_id: 1 },
  { id: 3, brand: 'Honda', model: 'Civic', status: 'available', year: 2022, branch_id: 2 },
  { id: 4, brand: 'Toyota', model: 'Corolla Cross', status: 'sold', year: 2024, branch_id: 2 }
]

const branches = [
  { id: 1, name: 'Bangbo Branch' },
  { id: 2, name: 'Bangkok Branch' }
]

// 1. for...of: simple loop
for (const vehicle of vehicles) {
  console.log(vehicle.model)
}

// 2. map: transform array to another array
const vehicleNames = vehicles.map((vehicle) => {
  return `${vehicle.brand} ${vehicle.model}`
})

// Short version
const vehicleNamesShort = vehicles.map((vehicle) => `${vehicle.brand} ${vehicle.model}`)

// 3. filter: keep only matching records
const availableVehicles = vehicles.filter((vehicle) => {
  return vehicle.status === 'available'
})

// 4. find: find first matching record
const vehicleId2 = vehicles.find((vehicle) => vehicle.id === 2)

// 5. some: at least one item matches?
const hasSoldVehicle = vehicles.some((vehicle) => vehicle.status === 'sold')

// 6. every: all items match?
const allToyota = vehicles.every((vehicle) => vehicle.brand === 'Toyota')

// 7. reduce: count/group by status
const countByStatus = vehicles.reduce((acc, vehicle) => {
  const status = vehicle.status
  acc[status] = (acc[status] || 0) + 1
  return acc
}, {})

// Convert object summary to array summary
const summaryByStatus = Object.entries(countByStatus).map(([status, total]) => {
  return { status, total }
})

// 8. Manual join in JavaScript
// Usually prefer SQL JOIN if data comes from DB, but this is useful for array/mock-data questions.
const vehiclesWithBranch = vehicles.map((vehicle) => {
  const branch = branches.find((branch) => branch.id === vehicle.branch_id)

  return {
    ...vehicle,
    branch_name: branch ? branch.name : null
  }
})

// 9. Chaining: filter + map
const availableToyotaNames = vehicles
  .filter((vehicle) => vehicle.brand === 'Toyota')
  .filter((vehicle) => vehicle.status === 'available')
  .map((vehicle) => `${vehicle.brand} ${vehicle.model}`)

// 10. Sort copy of array
// Use [...vehicles] so original array is not mutated.
const vehiclesByNewestYear = [...vehicles].sort((a, b) => b.year - a.year)

// 11. Build lookup map by id
const branchById = branches.reduce((acc, branch) => {
  acc[branch.id] = branch
  return acc
}, {})

const vehiclesWithBranchFastLookup = vehicles.map((vehicle) => {
  const branch = branchById[vehicle.branch_id]

  return {
    ...vehicle,
    branch_name: branch ? branch.name : null
  }
})

// 12. Async loop pattern
const fakeAsyncTask = async (vehicle) => {
  return `${vehicle.id}-${vehicle.model}`
}

const runSequential = async () => {
  const results = []

  for (const vehicle of vehicles) {
    const result = await fakeAsyncTask(vehicle)
    results.push(result)
  }

  return results
}

const runParallel = async () => {
  const results = await Promise.all(
    vehicles.map(async (vehicle) => {
      return await fakeAsyncTask(vehicle)
    })
  )

  return results
}

console.log({
  vehicleNames,
  vehicleNamesShort,
  availableVehicles,
  vehicleId2,
  hasSoldVehicle,
  allToyota,
  countByStatus,
  summaryByStatus,
  vehiclesWithBranch,
  availableToyotaNames,
  vehiclesByNewestYear,
  vehiclesWithBranchFastLookup
})
