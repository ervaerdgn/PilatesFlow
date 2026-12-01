# 🧘‍♀️ Pilates Flow

**Pilates Flow** is a full-stack web application designed to help users track their physical measurements, identify areas of physical discomfort via an interactive body map, receive targeted Pilates exercise recommendations, and maintain a personal health & exercise history.

🌐 **Live Demo:** [https://pilatesflow-phi.vercel.app/](https://pilatesflow-phi.vercel.app/)  
⚙️ **Backend API:** Deployed on Render (Docker + Spring Boot + PostgreSQL)

> *Note: Since the backend is hosted on Render's free tier, the first request after a period of inactivity may take 30–50 seconds to wake up.*

---

## ✨ Key Features

- **User Authentication & Recovery:** Secure registration, login, registered users preview, wrong-password detection, and phone-number-based password reset.
- **Interactive Body Map:** Gender-specific anatomical diagrams (Female & Male) allowing users to click on specific body regions (Neck, Right Arm, Left Arm, Back/Waist, Leg) to get tailored Pilates exercises.
- **Body Measurement Tracker:** Log, view, and delete body measurements over time (weight, chest, abdomen, hip, arms, and legs).
- **Discomfort & Exercise History:** Automatically records selected discomfort areas and recommended exercises with timestamps.
- **Account Management:** Update personal profile details, change passwords, or permanently delete an account with confirmation.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, JavaScript (ES6+), CSS3 |
| **Backend** | Java, Spring Boot, Spring Data JPA, RESTful API |
| **Database** | PostgreSQL |
| **Deployment & DevOps** | Docker, Render (Backend & DB), Vercel (Frontend) |

---

## 📸 Application Walkthrough

### 1. User Registration
New users can create an account by providing their first name, last name, password, and a recovery phone number for future password resets.

![User Registration](screenshots/1%20register.png)

---

### 2. Login & Registered Users List
Returning users can log in with their credentials. The screen also includes a toggleable list to view registered users in the system.

![Login Screen](screenshots/2%20login.png)

---

### 3. Invalid Password Handling
If an incorrect password is entered, the application provides immediate feedback and displays a direct link to the password recovery flow.

![Wrong Password Warning](screenshots/3%20wrong-password.png)

---

### 4. Password Reset
Users who forget their password can securely set a new one by verifying their name and registered recovery phone number.

![Password Reset](screenshots/4%20reset-password.png)

---


### 5. Unregistered User Login Attempt
If a user tries to log in with credentials that do not exist in the system, the application detects the unregistered account and prompts them to create a new one.

![Unregistered User Warning](screenshots/12.png)
---
### 6. Gender Selection
After logging in, users select their gender to load the corresponding anatomical body map. This preference can be switched at any time from the sidebar.

![Gender Selection](screenshots/5%20gender-selection.png)

---

### 7. Interactive Body Anatomy Maps
Users are presented with an interactive anatomical diagram tailored to their selection, featuring clickable points for common discomfort areas.

<table>
  <tr>
    <td align="center"><strong>Female Body Anatomy</strong></td>
    <td align="center"><strong>Male Body Anatomy</strong></td>
  </tr>
  <tr>
    <td><img src="screenshots/6%20anatomy-female.png" alt="Female Body Anatomy" width="100%"/></td>
    <td><img src="screenshots/7%20anatomy-male.png" alt="Male Body Anatomy" width="100%"/></td>
  </tr>
</table>

---

### 8. Selected Region & Exercise Recommendation
Clicking on a specific region (e.g., **Neck / Boyun**) highlights the area and provides a targeted Pilates exercise along with visual step-by-step illustrations and instructions.

![Selected Region and Exercise](screenshots/8%20selected-region.png)

---

### 9. Body Measurement Tracking Table
Users can track their physical progress by recording dated measurements—including weight, chest, abdomen, hip, arms, and legs—and manage past entries.

![Measurement Tracking Table](screenshots/9%20measurement.png)

---

### 10. Discomfort & Exercise History
Every time a user selects a discomfort area and views an exercise, it is automatically logged with the date so they can monitor their recurring pain points and routines.

![Discomfort and Exercise History](screenshots/10%20history.png)

---

### 11. Account Settings
Users can update their name, surname, recovery phone number, or password, as well as permanently delete their account and associated data.

![Account Settings](screenshots/11%20settings.png)

---

## 🚀 Running Locally

### Prerequisites
- Java 17+ & Maven
- Node.js (v18+)
- PostgreSQL
- 
### 1. Clone the Repository
git clone https://github.com/ervaerdgn/PilatesFlow.git
cd PilatesFlow