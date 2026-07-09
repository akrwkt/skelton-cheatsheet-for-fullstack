# Node.js Native HTTP + JavaScript Data Operations

Use this folder when the test skeleton does not use Express, or when you need to process arrays/data manually in JavaScript.

## Files

- `native-http-server.js` — Native Node.js HTTP server without Express.
- `js-data-operations.js` — JavaScript equivalents of common Python operations: loop, map, filter, find, reduce, join-like mapping.

## Native HTTP mental model

Express:

```js
app.get('/vehicles', (req, res) => {
  res.json(data)
})
```

Native Node HTTP:

```js
const http = require('http')

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/vehicles') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(data))
  }
})
```

## JavaScript data operation quick map

```txt
Python for loop          -> for (const item of items)
Python list comprehension -> items.map(...)
Python filter list        -> items.filter(...)
Python find one           -> items.find(...)
Python any                -> items.some(...)
Python all                -> items.every(...)
Python group/count dict   -> items.reduce(...)
```

## When to use SQL vs JavaScript

Prefer SQL for:

```txt
WHERE / JOIN / GROUP BY / ORDER BY / LIMIT
```

Use JavaScript for:

```txt
validation / if-else business rules / response formatting / array mock-data questions
```
