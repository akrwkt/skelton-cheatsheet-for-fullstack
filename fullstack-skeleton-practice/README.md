# Coding Test Skeleton Practice

General practice skeleton for Junior Full Stack coding tests.

Focus areas:
- Node.js / Express style REST API
- PostgreSQL SQL patterns
- React CRUD patterns
- Case study / project simulation explanation

> Note: This repo is for preparation and practice. Confirm with the test coordinator whether personal notes or repositories are allowed during the actual test.

## Quick Mental Model

Backend:
```txt
request -> read params/query/body -> validate -> query DB -> return JSON
```

React:
```txt
state -> fetch API -> setState -> render list -> user action -> call API -> refresh
```

SQL:
```txt
SELECT -> FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> ORDER BY -> LIMIT
```

## Folders

```txt
backend-express-postgres/  Express + PostgreSQL route skeletons
frontend-react-crud/       React fetch/form/update/delete skeleton
sql-cheatsheet/            PostgreSQL SQL examples
case-study/                Project simulation framework
```

## Extra: Node.js Native HTTP + JavaScript Data Operations

See `nodejs-http-js/` for:

- Native Node.js HTTP server skeleton without Express
- JavaScript array/data operations: `for...of`, `map`, `filter`, `find`, `some`, `every`, `reduce`
- Manual join-like mapping for array/mock-data questions
- Async loop patterns
