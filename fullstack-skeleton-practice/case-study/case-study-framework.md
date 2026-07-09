# Case Study / Project Simulation Framework

Use this structure when receiving a project simulation requirement.

## 1. Clarify Requirement

Ask only requirement-level questions, not implementation answers.

Good questions:

```txt
If status is not provided, should the API return all records?
Should update modify the full record or only the status field?
Should summary be grouped by status only or also by branch?
Is this field required or optional?
```

## 2. Identify Entities

Example: Test Drive Booking System

```txt
customers
- id
- name
- phone

vehicles
- id
- brand
- model
- status
- branch_id

branches
- id
- name
- location

bookings
- id
- customer_id or customer_name
- vehicle_id
- branch_id
- booking_date
- status
- created_at
```

## 3. Define Relationships

```txt
1 branch has many vehicles
1 branch has many bookings
1 vehicle has many bookings
1 booking belongs to one vehicle and one branch
```

## 4. Design APIs

```txt
GET    /bookings
GET    /bookings?status=pending
GET    /bookings/:id
POST   /bookings
PUT    /bookings/:id/status
DELETE /bookings/:id
GET    /bookings-summary/status
```

## 5. Frontend Flow

```txt
Dashboard page
- summary by status
- list records
- filter by status
- add form
- update status button
- delete/cancel button
```

## 6. Implementation Priority

```txt
1. DB schema / understand provided DB
2. SQL SELECT/JOIN
3. GET list API
4. React fetch/render
5. POST create
6. PUT update
7. DELETE
8. Summary/filter
9. Basic validation/error handling
```

## 7. Explanation Script

```txt
I started by identifying the main entities and relationships.
Then I designed the database query/API endpoints around the required user actions.
For the backend, I used REST APIs for listing, creating, updating, and deleting records.
For the database, I used JOIN to combine related data and GROUP BY for summary data.
For the frontend, I used React state and effects to fetch and render data, then added form and button actions for CRUD operations.
I implemented the core happy path first, then added basic validation and error handling where time allowed.
```
