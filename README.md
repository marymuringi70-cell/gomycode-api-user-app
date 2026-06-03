# User List App

## 📌 Project Overview

This project demonstrates how to consume data from an external API using React. The application fetches a list of users from the JSONPlaceholder API and displays the information on the screen.

The project utilizes React Hooks (`useState` and `useEffect`) for state management and lifecycle handling, Axios for making HTTP requests, and Tailwind CSS for styling.

---

## 🎯 Objectives

* Create a React application.
* Install and use Axios.
* Fetch user data from an API.
* Store API data using React state.
* Display fetched users dynamically.
* Apply custom styling to enhance the user interface.

---

## 🛠 Technologies Used

* React
* Axios
* JavaScript (ES6+)
* Tailwind CSS
* JSONPlaceholder API

---

## 📡 API Used

JSONPlaceholder Users Endpoint:

https://jsonplaceholder.typicode.com/users

---

## ⚙️ Features

* Fetches user data from an external API.
* Uses `useEffect` to perform API calls when the component mounts.
* Uses `useState` to store the fetched users.
* Dynamically renders users using the `map()` method.
* Responsive and modern user interface with Tailwind CSS.
* Handles loading states for a better user experience.

---

## 📂 Project Structure

```text
src/
│
├── components/
│   └── UserList.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🚀 Installation and Setup

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project folder:

```bash
cd user-list-app
```

3. Install dependencies:

```bash
npm install
```

4. Install Axios:

```bash
npm install axios
```

5. Start the development server:

```bash
npm run dev
```

---

## 📖 How It Works

1. When the application loads, the `useEffect` hook is triggered.
2. Axios sends a GET request to the JSONPlaceholder API.
3. The returned user data is stored in the `listOfUser` state using `useState`.
4. The application maps through the array of users and displays each user's details in a styled card.

---

## 📸 Expected Output

The application displays a list of users including:

* Name
* Username
* Email
* Phone Number
* Website

Each user is presented in a clean and responsive card layout.

---

## 👩‍💻 Author

**Mary Muringi Alice**

Full-Stack Developer | React Enthusiast | Lifelong Learner
