# BMI Calculator with Node.js and Express.js

## 1. Student Information

- **Name:** Bazarbay Uldanay
- **Group:** SE-2512
- **Course:** WEB Technologies 2 (Back End) 
- **Assignment:** Assignment 1 – BMI Calculator with Routing in Node.js

---

## 2. Project Overview

The BMI Calculator is a web application developed using Node.js and Express.js. The main purpose of this project is to calculate a user's Body Mass Index (BMI) based on their weight and height.

The application allows users to enter their weight in kilograms and height in centimeters through an HTML form. After submitting the form, the server receives the data using a POST request, validates the input, and calculates the BMI using the standard formula.

Based on the calculated result, the application displays the BMI value and its corresponding category: Underweight, Normal Weight, Overweight, or Obese.

The project also includes input validation to prevent invalid values, as well as a responsive user interface styled with CSS.

This assignment demonstrates the basic concepts of server-side programming, including HTTP methods, routing, middleware, request handling, and server-side validation.

---

## 3. Project Setup

First, I created a new Node.js project and initialized it using npm. Then, I installed Express.js to create the web server.

Commands used:

```bash
npm init -y
npm install express
```

**Screenshot:**

![Project Setup](screenshots/00.png)

---

## 4. Project Structure

The project is organized into separate folders and files to keep the code clean and easy to manage.

- `server.js` – Main Express server and application routes.
- `views/` – Contains HTML pages.
- `public/` – Contains CSS and client-side JavaScript files.
- `package.json` – Contains project information and dependencies.
- `README.md` – Project documentation.

**Screenshot:**

![Project Structure](screenshots/01.png)

---

## 5. Express Server and Middleware

I created an Express server that listens on port 3000.

I also used built-in Express middleware:

- `express.urlencoded({ extended: true })` – Parses form data from POST requests.
- `express.static('public')` – Serves static files such as CSS and JavaScript.

**Screenshot:**

![Express Server](screenshots/02.png)

---

## 6. GET Route and HTML Form

I created a GET route (`/`) that displays the main BMI Calculator page.

The HTML form allows users to enter their weight in kilograms and height in centimeters.

**Screenshot:**

![Main Page](screenshots/03.png)

---

## 7. POST Route and BMI Calculation

I implemented a POST route (`/calculate-bmi`) to receive the user's weight and height.

The server converts the height from centimeters to meters and calculates BMI using the formula:

**BMI = Weight (kg) / Height (m)²**

The application determines the BMI category based on the calculated value.

**Screenshot:**

![BMI Calculation](screenshots/08.png)

---

## 8. Input Validation

![Zero Values](screenshots/07.png)

---

## 9. BMI Result Page

After successful calculation, the user is redirected to a separate result page.

The page displays the calculated BMI value, its category, and a button to calculate again.

Different colors are used to represent BMI categories.

**Screenshot:**

![BMI Result](screenshots/04.png)
![BMI Result](screenshots/05.png)
![BMI Result](screenshots/06.png)

---

## 10. User Interface and CSS Styling

I used CSS to create a clean and responsive interface.

The design includes:

- A light background.
- A white container with rounded corners.
- Green headings and buttons.
- Styled input fields.
- Color-coded BMI categories.
- Hover effects for buttons.

---

## 11. Testing

I tested the application using different weight and height values to check the BMI calculation and category classification.

The application was tested with:

- Underweight values.
- Normal weight values.
- Overweight values.
- Obese values.
- Invalid and empty inputs.

---

## 12. Conclusion

In this assignment, I developed a BMI Calculator using Node.js and Express.js.

During the project, I learned how to create an Express server, configure middleware, handle GET and POST requests, process HTML form data, and implement server-side validation.

I also practiced working with HTML, CSS, and JavaScript to create a simple and user-friendly web application.

This assignment helped me understand the basic principles of server-side programming and how a web application communicates with a server.