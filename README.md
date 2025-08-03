
---

## 🧩 Aggregation Examples Included

The following MongoDB aggregation stages are included (commented out for switching as needed):

### 1. `$match + $project`

- Filters courses based on `status`, `price`, etc.
- Selects only specific fields like `title` and `price`.

### 2. `$group + $sort`

- Groups courses by `category` and calculates:
  - Total price
  - Count of courses (if uncommented)

### 3. `$lookup + $unwind + $project`

- Joins the `users` collection to fetch `educatorDetails`.
- Acts like Mongoose `.populate()`.

### 4. `$addFields + $project`

- Dynamically calculates `finalPrice` based on discount.
- Uses `$subtract`, `$multiply`, and `$round`.

### 5. `$facet`

- Runs **multiple aggregations in parallel**:
  - Total approved count
  - Top enrolled courses
  - Recently added courses

### 6. `$unwind + $lookup`

- Unwinds `chapters` array and joins it with the `chapters` collection.
- Returns chapter titles linked to a course.

### 7. `$sortByCount`

- Counts number of documents per `category` and sorts in descending order.

✅ This is the **currently active example** in the route.

---

## 🚀 How to Use

1. Make a `GET` request to:

