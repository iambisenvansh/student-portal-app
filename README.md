# Student Portal App — Frontend (React Native + Expo)

This is the **frontend** for the _Student Portal System_ built using **React Native**, **Expo** and **React Navigation**.  
The same codebase runs on **web** (Expo Web) and can be extended to Android/iOS.

The app connects to a **Spring Boot + JWT** backend and supports **role-based dashboards** for:

- **Student**
- **Teacher**
- **Admin**

---

## ✨ Features

- 🔐 **JWT Authentication**
  - Login with email & password
  - Signup with validations (email, mobile, duplicate checks – handled via backend)
- 👤 **Role-based UI**
  - **Student**: sees rank list & available courses  
  - **Teacher**: assign/update student points  
  - **Admin**: create & view courses
- 🌗 **Light / Dark Theme Toggle**
  - Global theme switch via React Navigation theme + custom `ThemeToggle` component
- 📊 **Rank List**
  - Students sorted by points
- 📚 **Courses**
  - Admin adds courses  
  - Students can view all available courses
- 🧩 Clean architecture with separate folders for:
  - `screens`, `navigation`, `api`, `store`, `components`

---

## 🧱 Tech Stack

- **React Native** (via Expo)
- **Expo** (CLI, Web)
- **React Navigation** (Native Stack)
- **Axios** for API calls
- **Redux Toolkit** (optional / ready for extension)
- **JavaScript (ES6+)**

Backend (separate repo):

- **Spring Boot**
- **H2 / SQL Database**
- **Spring Security + JWT**

---

## 📁 Folder Structure

```bash
student-portal-app/
  app.json
  package.json
  App.js

  src/
    api/
      client.js          # Axios instance (baseURL -> Spring Boot backend)

    navigation/
      AppNavigator.js    # Stack navigator (Login, Signup, StudentHome, TeacherHome, AdminHome)

    screens/
      LoginScreen.js
      SignupScreen.js
      StudentHomeScreen.js
      TeacherHomeScreen.js
      AdminHomeScreen.js

    components/
      ThemeToggle.js     # Light/Dark switch

    store/
      authSlice.js       # (optional) auth state, can be used later
      index.js

  assets/
    # icons, splash images, etc.


## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

# Student Portal App — Frontend (React Native + Expo)

This is the **frontend** for the _Student Portal System_ built using **React Native**, **Expo** and **React Navigation**.  
The same codebase runs on **web** (Expo Web) and can be extended to Android/iOS.

The app connects to a **Spring Boot + JWT** backend and supports **role-based dashboards** for:

- **Student**
- **Teacher**
- **Admin**

---

## ✨ Features

- 🔐 **JWT Authentication**
  - Login with email & password
  - Signup with validations (email, mobile, duplicate checks – handled via backend)
- 👤 **Role-based UI**
  - **Student**: sees rank list & available courses  
  - **Teacher**: assign/update student points  
  - **Admin**: create & view courses
- 🌗 **Light / Dark Theme Toggle**
  - Global theme switch via React Navigation theme + custom `ThemeToggle` component
- 📊 **Rank List**
  - Students sorted by points
- 📚 **Courses**
  - Admin adds courses  
  - Students can view all available courses
- 🧩 Clean architecture with separate folders for:
  - `screens`, `navigation`, `api`, `store`, `components`

---

## 🧱 Tech Stack

- **React Native** (via Expo)
- **Expo** (CLI, Web)
- **React Navigation** (Native Stack)
- **Axios** for API calls
- **Redux Toolkit** (optional / ready for extension)
- **JavaScript (ES6+)**

Backend (separate repo):

- **Spring Boot**
- **H2 / SQL Database**
- **Spring Security + JWT**

---

## 📁 Folder Structure

```bash
student-portal-app/
  app.json
  package.json
  App.js

  src/
    api/
      client.js          # Axios instance (baseURL -> Spring Boot backend)

    navigation/
      AppNavigator.js    # Stack navigator (Login, Signup, StudentHome, TeacherHome, AdminHome)

    screens/
      LoginScreen.js
      SignupScreen.js
      StudentHomeScreen.js
      TeacherHomeScreen.js
      AdminHomeScreen.js

    components/
      ThemeToggle.js     # Light/Dark switch

    store/
      authSlice.js       # (optional) auth state, can be used later
      index.js

  assets/
    # icons, splash images, etc.
