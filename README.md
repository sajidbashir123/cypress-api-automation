# Cypress API Automation – AutomationExercise

## 📌 Project Overview

This project contains **API automation test cases** written using **Cypress** for the public demo website **AutomationExercise**.

🔗 Website under test:[https://automationexercise.com/]

(https://automationexercise.com/)

The purpose of this project is to validate different **REST APIs** provided by AutomationExercise, including **GET, POST, PUT, and DELETE** requests, along with proper response validation.

---

## 🧰 Tech Stack

- **Cypress** (API Automation)
- **JavaScript**
- **Node.js**
- **Mocha** (Test Runner)
- **Chai** (Assertions)

---

## ✅ APIs Covered

The following API scenarios are automated:

✅ API 1: Get All Products List
✅ API 2: POST To All Products List
✅ API 3: Get All Brands List
✅ API 4: PUT To All Brands List
✅ API 5: POST To Search Product
✅ API 6: POST To Search Product without search_product parameter
✅ API 7: POST To Verify Login with valid details
✅ API 8: POST To Verify Login without email parameter
✅ API 9: DELETE To Verify Login
✅ API 10: POST To Verify Login with invalid details
✅ API 11: POST To Create / Register User Account
✅ API 12: DELETE METHOD To Delete User Account
✅ API 13: PUT METHOD To Update User Account
✅ API 14: GET User Account Detail by Email

---

## ⚙️ Prerequisites

Make sure the following tools are installed on your system:

- Node.js (v16 or later)
- npm (comes with Node.js)
- VS Code (recommended)

---

## 🚀 Installation & Setup

1️⃣ Clone the repository

```bash
git clone <repository-url>
```

2️⃣ Navigate to the project directory

```bash
cd cypress-api-automation
```

3️⃣ Install dependencies

```bash
npm install
```

---

## ▶️ How to Run Tests

### Run all API tests (Headless mode)

```bash
npx cypress run
```

### Open Cypress Test Runner

```bash
npx cypress open
```

Then select:

```
E2E Testing → Browser → API test file
```

---

## 📊 Reports & Logs

- Cypress provides **detailed logs** in the terminal
- API request and response details can be viewed in the Cypress runner
- Assertions ensure response validation

---

## 👤 Author

**Muhammad Sajid Bashir**
SQA Engineer | API & Automation Testing

---
