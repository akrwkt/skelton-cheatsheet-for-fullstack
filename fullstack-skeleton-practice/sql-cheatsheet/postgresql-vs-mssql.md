# PostgreSQL vs MSSQL Quick Difference

Core SQL is mostly the same:

```sql
SELECT ...
FROM ...
JOIN ... ON ...
WHERE ...
GROUP BY ...
HAVING ...
ORDER BY ...
INSERT ...
UPDATE ...
DELETE ...
```

## Key Differences

| Concept | PostgreSQL | MSSQL |
|---|---|---|
| Limit rows | `LIMIT 10` | `SELECT TOP 10` or `OFFSET ... FETCH` |
| Auto increment | `SERIAL` / `IDENTITY` | `IDENTITY(1,1)` |
| Return changed row | `RETURNING *` | `OUTPUT INSERTED.*` / `OUTPUT DELETED.*` |
| Node parameter | `$1`, `$2` with `pg` | `@id`, `@status` with `mssql` |
| Current datetime | `NOW()` / `CURRENT_TIMESTAMP` | `GETDATE()` / `SYSDATETIME()` |
| Boolean | `BOOLEAN` | `BIT` |
| Case-insensitive search | `ILIKE` | Usually `LIKE`, depends on collation |

## PostgreSQL parameterized query

```js
await pool.query(
  'SELECT * FROM vehicles WHERE id = $1',
  [id]
)
```

## MSSQL style concept

```js
await pool.request()
  .input('id', sql.Int, id)
  .query('SELECT * FROM vehicles WHERE id = @id')
```
