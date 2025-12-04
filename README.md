# 📱 GamiFy

<p align="center">
  <img src="./src/assets/gamifyLogo.png" alt="GamiFy Logo" width="120">
</p>

> **GamiFy** is a React Router–based frontend-only web project that simulates a game gallery interface.  
> Users can browse games, view details, and register/login using Firebase authentication.  
> This project demonstrates routing, state management, Firebase authentication, and dynamic UI features.  
> 🔗 **Live Demo:** [https://gamify50.netlify.app/](https://gamify50.netlify.app/)

![Status](https://img.shields.io/badge/status-active-brightgreen)
![React](https://img.shields.io/badge/React-18.3-blue)
![Vite](https://img.shields.io/badge/Vite-5.x-purple)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3.x-blue)
![DaisyUI](https://img.shields.io/badge/DaisyUI-2.x-orange)
![Swiper](https://img.shields.io/badge/Swiper-9.x-yellowgreen)
![Toastify](https://img.shields.io/badge/React--Toastify-9.x-lightgrey)
![Lucide](https://img.shields.io/badge/Lucide-Icons-lightblue)
![React Spinners](https://img.shields.io/badge/React--Spinners-1.x-red)
![Framer Motion](https://img.shields.io/badge/Framer--Motion-11.x-ff0054?logo=framer&logoColor=white)

---

## :ledger: Index

- [About](#beginner-about)
- [Features](#sparkles-features)
- [Usage](#zap-usage)
  - [Installation](#electric_plug-installation)
- [Technologies & Packages](#tools-technologies--packages-used)
- [Development](#wrench-development)
  - [Pre-Requisites](#notebook-pre-requisites)
  - [Folder Structure](#file_folder-folder-structure)
  - [Build & Deployment](#hammer-build--rocket-deployment)
- [Community](#cherry_blossom-community)
  - [Contribution](#fire-contribution)
- [FAQ](#question-faq)
- [Resources](#page_facing_up-resources)

---

## :beginner: About

**GamiFy** is a frontend-only **React Router–based Game Gallery** with Firebase authentication.  
It allows users to:

- Register, login, or authenticate with Google.  
- Reset password for registered accounts.  
- View popular games based on ratings.  
- View detailed information for each game.  

This project demonstrates:

- ⚛️ Component-based architecture with React  
- 🧭 Routing using React Router  
- 🔔 Notifications using React Toastify  
- 🎨 Responsive UI with Tailwind CSS & DaisyUI  
- 📦 Carousel/slider with Swiper  
- ⏳ Loading spinners using React Spinners  
- 🖋️ Icons with Lucide Icons  

---

## :sparkles: Features

| Feature | Description |
|---------|-------------|
| 🔍 **Registration** | Users can register using a valid email. |
| 🔑 **Login & Google Auth** | Users can login using email/password or Google authentication. |
| 🔄 **Reset Password** | Users can reset their password using Firebase. |
| 📝 **Game Details Page** | Users can visit game detail pages after logging in. |
| 📱 **Responsive UI** | Works on both desktop and mobile screens. |
| 🎨 **Theme & Styling** | Beautiful UI using TailwindCSS, DaisyUI, and Lucide icons. |
| 🌀 **Carousel Slider** | View popular games in a Swiper slider. |
| 🔔 **Notifications** | Toast notifications for login, registration, and errors using React Toastify. |
| ⏳ **Loading State** | React Spinners for loading indicators. |

---

## :zap: Usage

You can also view the live project here:  
[🌐 Visit Live Demo](https://gamify50.netlify.app/)

### :electric_plug: Installation

```bash
# Clone the repository
git clone https://github.com/programming-hero-web-course2/b12-a9-firesheild-sohancse53.git

# Navigate to project directory
cd b12-a9-firesheild-sohancse53

# Install dependencies
npm install

# Core styling
npm install tailwindcss daisyui

# UI & interaction libraries
npm install swiper react-toastify lucide-react react-spinners framer-motion


# Start development server
npm run dev
