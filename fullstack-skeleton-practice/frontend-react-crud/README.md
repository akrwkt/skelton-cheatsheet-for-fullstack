# React CRUD Skeleton

Core patterns:

```txt
useState = store changing data
useEffect = run when page/component loads
fetch = call backend API
map = render list
form onSubmit = create data
button onClick = update/delete data
```

## Pattern Mapping

GET:
```txt
useEffect -> fetchVehicles() -> setVehicles(data) -> vehicles.map(...)
```

POST:
```txt
form state -> handleChange -> handleSubmit -> fetch POST -> refresh list
```

PUT / DELETE:
```txt
button onClick -> fetch PUT/DELETE -> refresh list
```

## Important Notes

Use this style for click handlers:

```jsx
<button onClick={() => handleDelete(vehicle.id)}>Delete</button>
```

Do not do this because it runs immediately during render:

```jsx
<button onClick={handleDelete(vehicle.id)}>Delete</button>
```
