# Resume Generator - MERN Stack

A modern, responsive resume builder application built with the MERN stack (MongoDB, Express.js, React, Node.js). Create professional resumes with ease and export them as PDF.

## ✨ Features

### 📝 **Comprehensive Resume Sections**
- **Personal Information**: Full name, email, phone, address, professional summary
- **Professional Photo**: Optional profile picture upload (square format, positioned top-left)
- **Work Experience**: Company, role, duration, detailed descriptions with bullet points
- **Education**: School/university, degree, graduation year
- **Skills**: Customizable skills list with tags
- **Projects**: Project titles, links, and descriptions

### 🎨 **Modern UI/UX**
- **Responsive Design**: Works on desktop and mobile devices
- **Intuitive Editor**: Color-coded sections with helpful placeholders and tips
- **Real-time Preview**: See changes instantly in resume format
- **Professional Styling**: Clean, modern interface with gradient navbar
- **Custom Scrollbar**: Premium-styled scrollbar for better user experience

### 📄 **PDF Export**
- **One-click PDF Download**: Export resumes as professional PDF documents
- **Print-optimized Layout**: A4-sized resume format (210mm x 297mm)
- **High-quality Output**: Crisp text and images for professional use

### 🔐 **Authentication System**
- **User Registration**: Secure account creation with password hashing
- **JWT Authentication**: Token-based authentication for secure access
- **Protected Routes**: Resume data tied to authenticated users

### 💾 **Data Management**
- **Local Storage**: Resume data saved locally in browser during editing
- **MongoDB Integration**: Persistent storage with user accounts
- **CRUD Operations**: Create, read, update, and manage multiple resumes

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account (for database)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ResumeCreator
   ```

2. **Backend Setup**
   ```bash
   cd server
   npm install
   ```

   Create a `.env` file in the server directory:
   ```env
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_jwt_key_here
   PORT=5000
   ```

   Start the backend server:
   ```bash
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd ../client
   npm install
   npm start
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **React-to-Print**: PDF generation library
- **Axios**: HTTP client for API calls

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing

### Development Tools
- **Create React App**: React application setup
- **ESLint**: Code linting
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

## 📁 Project Structure

```
ResumeCreator/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Navbar.js
│   │   │   ├── ResumeEditor.js
│   │   │   └── ResumePreview.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Node.js backend
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── README.md
```

## 🎯 Usage Guide

### Creating a Resume
1. **Access the Editor**: Click "Edit Resume" from the navbar
2. **Add Personal Info**: Fill in your contact details and professional summary
3. **Upload Photo**: Optionally add a professional headshot
4. **Add Experience**: Include your work history with detailed descriptions
5. **Add Education**: List your educational background
6. **List Skills**: Add relevant technical and soft skills
7. **Include Projects**: Showcase your notable projects
8. **Preview & Export**: Switch to preview mode and download as PDF

### Resume Building Tips
- **Keep it concise**: Aim for 1 page, focus on recent 10-15 years
- **Use action verbs**: Start bullet points with words like "Developed", "Managed", "Improved"
- **Quantify achievements**: Include numbers and percentages where possible
- **Tailor content**: Customize for each job application
- **Proofread**: Check for typos and formatting consistency

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Resumes
- `POST /api/resumes` - Create/update resume (authenticated)
- `GET /api/resumes` - Get user's resumes (authenticated)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by professional resume builders
- Icons from Heroicons/Lucide React
- UI components styled with Tailwind CSS

---

**Happy Resume Building!** 🎉

### 1. Prerequisites
- Node.js installed
- MongoDB Atlas account (for the database)

### 2. Backend Setup
1. Navigate to `/server`.
2. Run `npm install`.
3. Create a `.env` file and add:
   ```text
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   PORT=5000