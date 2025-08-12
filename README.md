# LeadMasters Assessment - Full-Stack Exam Application

A full-stack web application for conducting online examinations with user authentication, exam management, and real-time scoring.

## 🚀 Features

- **User Authentication**: Secure registration and login system with JWT tokens
- **Exam Management**: Dynamic exam creation and management
- **Real-time Scoring**: Instant exam results and feedback
- **Responsive Design**: Mobile-friendly interface
- **Progress Tracking**: Track exam completion and scores

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **Context API** for state management
- **CSS3** for styling
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Bcrypt** for password hashing
- **CORS** enabled

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd leadmasters-assessment
```

### 2. Backend Setup

#### Navigate to backend directory:
```bash
cd backend
```

#### Install dependencies:
```bash
npm install
```

#### Environment Variables:
Create a `.env` file in the backend directory:
```bash
touch .env
```

Add the following variables:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/leadmasters
JWT_SECRET=your-super-secret-jwt-key-here
```

#### Start MongoDB:
- **Local MongoDB**: Make sure MongoDB service is running
- **MongoDB Atlas**: Update `MONGO_URI` with your connection string

#### Seed the database (optional):
```bash
npm run seeder
```

#### Start the backend server:
```bash
npm run dev
```
The server will start on `http://localhost:5000`

### 3. Frontend Setup

#### Navigate to frontend directory:
```bash
cd ../frontend
```

#### Install dependencies:
```bash
npm install
```

#### Start the development server:
```bash
npm run dev
```
The frontend will start on `http://localhost:5173`

## � Project Structure

```
leadmasters-assessment/
├── backend/
│   ├── controllers/          # Route controllers
│   ├── data/                 # Seed data
│   ├── middleware/           # Authentication middleware
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── utils/               # Utility functions
│   ├── server.js            # Main server file
│   ├── seeder.js            # Database seeder
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # React context providers
│   │   ├── pages/          # Page components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── public/             # Static assets
│   └── package.json
└── README.md
```

## 🔧 Available Scripts

### Backend Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seeder` - Seed database with sample questions

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔐 Default Test Users
After running the seeder, you can use these test accounts:

**Test User:**
- Email: test@example.com
- Password: password123
## 🧪 Testing the Application

1. **Start both servers** (backend on port 5000, frontend on port 5173)
2. **Register a new account** or use test credentials
3. **Take an exam** - Available exams will be displayed on the homepage
4. **View results** - Get instant feedback after completing an exam

## 🐛 Troubleshooting

### Common Issues

#### MongoDB Connection Error
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB if not running
sudo systemctl start mongod
```

#### Port Already in Use
```bash
# Kill process using port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process using port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

#### CORS Issues
- Ensure backend is running on `http://localhost:5000`
- Check that `cors` is properly configured in `server.js`

#### Environment Variables Not Loading
- Make sure `.env` file exists in the backend directory
- Restart the backend server after adding environment variables

## 🚀 Production Deployment

### Backend Deployment
1. Set `NODE_ENV=production`
2. Use a production MongoDB URI
3. Use a strong JWT secret
4. Deploy to services like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to services like Netlify, Vercel, or GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email srivishnu6648@gmail.com or create an issue in the repository.
