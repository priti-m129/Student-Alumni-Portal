# Student Alumni Portal 🎓

A full-stack web application designed to connect students and alumni through networking, knowledge sharing, career guidance, and professional experiences.

The Student Alumni Portal provides a common platform where students and alumni can interact, share achievements, publish posts, and exchange valuable career insights.

## ✨ Features

- **User Authentication:** Secure registration and login using Clerk.
- **Student & Alumni Networking:** A platform for connecting students and alumni.
- **User Profiles:** Manage and share professional and academic information.
- **Community Posts:** Create posts, share updates, and interact with the community.
- **Alumni Stories:** Share experiences, achievements, and career journeys.
- **Dashboard:** Access portal features through a centralized interface.
- **Admin Functionality:** Administrative capabilities, subject to configured roles and permissions.
- **Database Integration:** Store application information using MongoDB.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Frontend | Next.js, React.js, TypeScript |
| Styling | Tailwind CSS |
| Authentication | Clerk |
| Database | MongoDB Atlas |
| Backend | Next.js server-side functionality |
| Package Manager | npm |
| Version Control | Git and GitHub |

*Confirm the styling and database libraries against package.json before publishing this list.*


### Main Application Modules

- Authentication and user management
- Student and alumni profiles
- Community posts
- Alumni stories
- Dashboard
- Database connectivity

## 🚀 Installation and Setup

### Prerequisites

- Node.js 20.9 or later
- npm
- MongoDB Atlas account
- Clerk account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/priti-m129/Student-Alumni-Portal.git
```

### 2. Navigate to the project directory

```bash
cd Student-Alumni-Portal
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

```env
MONGODB_URI=your_mongodb_connection_string

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/create-profile
```

Replace the placeholders with your own credentials.

**Never upload `.env.local` or expose private API keys in the repository.**

### 5. Start the development server

```bash
npm run dev
```

### 6. Open the application

Visit:

```text
http://localhost:3000
```

## 📸 Screenshots and Demonstration
Directory
<img width="421" height="845" alt="image" src="https://github.com/user-attachments/assets/f63c245f-12c9-482a-8b8b-80184bcd0372" />
Output screenshots:
Application homepage 
<img width="1895" height="980" alt="image" src="https://github.com/user-attachments/assets/012b58e6-cea1-4f17-bc98-c186c2a8d680" />
<img width="1880" height="944" alt="image" src="https://github.com/user-attachments/assets/f4f5c9cd-c504-48b1-938f-15ea71ab7bbd" />
SignUp page
<img width="1561" height="806" alt="image" src="https://github.com/user-attachments/assets/aedcc079-4f34-4afe-bef4-78ef990779be" />
SignIn Page
<img width="1351" height="876" alt="image" src="https://github.com/user-attachments/assets/f9c33af9-563c-4b6e-969b-0beb1045b50c" />
Student dashboard
<img width="1890" height="992" alt="image" src="https://github.com/user-attachments/assets/44e96af9-b1c9-414a-9217-01d57d580605" />
 Alumni Dashboard
 <img width="1812" height="968" alt="image" src="https://github.com/user-attachments/assets/1b85811f-c6d3-4113-993f-eea4f9bce616" />

## 🧪 Testing

The following areas should be tested:

- User registration and login.
- Authentication and logout.
- Database connectivity.
- Creating and displaying community posts.
- Submitting and displaying alumni stories.
- User profile functionality.
- Access control for protected pages.
- Validation and error handling.

Automated test coverage should be documented once a test suite has been configured and executed.

## ⚠️ Known Limitations

- The application requires valid MongoDB Atlas credentials.
- Clerk authentication requires a configured Clerk application.
- Some functionality may depend on the configured user roles and permissions.
- Production deployment and production authentication settings need separate configuration.
- Automated testing coverage needs to be established and verified.

## 🔐 Security

- Environment variables are excluded from Git tracking.
- Private API keys and database credentials must remain confidential.
- Authentication and authorization should be enforced on protected server-side operations.

## 👩‍💻 Author

**Priti Santosh Merukar**

GitHub: [@priti-m129](https://github.com/priti-m129)

Repository: [Student-Alumni-Portal](https://github.com/priti-m129/Student-Alumni-Portal)

---
# Code0 Usage Experience: I have used Code0 to support full-stack development and improve my coding workflow. My experience includes:
1. Project Development: Creating and modifying frontend components and application features.
2. Debugging: Identifying and fixing errors in code, resolving runtime issues, and improving functionality.
3. API Integration: Working with REST APIs and connecting frontend components with backend services.
4. Database Integration: Working with MongoDB and MySQL for storing, retrieving, and managing application data.
5. Code Optimization: Improving code readability, reusability, structure, and maintainability.

⭐ If you find this project useful, feel free to explore the source code and share suggestions for improvement.
