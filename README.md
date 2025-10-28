# GiftLink - Gift Recommendation Platform

A full-stack gift recommendation and management platform built with Node.js, Express, MongoDB, and React.

## 🚀 Deployment URLs

- **Frontend (Landing Page)**: https://giftlink-frontend.netlify.app
- **Main Application**: https://giftlink-app.netlify.app  
- **Backend API**: https://giftlink-api.herokuapp.com
- **API Documentation**: https://giftlink-api.herokuapp.com/api/docs
- **Health Check**: https://giftlink-api.herokuapp.com/health

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Core Features
- **User Authentication**: Registration, login, and profile management
- **Gift Management**: Browse, search, and filter gifts by category, price, and tags
- **Advanced Search**: Multi-criteria filtering with pagination and sorting
- **Sentiment Analysis**: AI-powered review analysis using Natural Language Processing
- **Responsive Design**: Mobile-first responsive UI components

### Pages & Components
- **Landing Page**: Welcome page with platform overview
- **Main Application**: Gift browsing and search interface
- **Registration Page**: User account creation with validation
- **Login Page**: User authentication with remember me option
- **Gift Details**: Individual gift information and reviews
- **Search Results**: Filtered and sorted gift listings
- **Navigation Bar**: Consistent navigation across all pages

## 🛠 Technology Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with native driver
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Helmet, bcrypt, rate limiting
- **AI/ML**: Natural.js for sentiment analysis
- **Validation**: Joi schema validation
- **Testing**: Jest, Supertest

### Frontend
- **Framework**: React 18+
- **Routing**: React Router DOM
- **Styling**: CSS3 with responsive design
- **HTTP Client**: Fetch API
- **Testing**: React Testing Library, Jest

### DevOps & Deployment
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions
- **Hosting**: Heroku (Backend), Netlify (Frontend)
- **Database**: MongoDB Atlas
- **Monitoring**: Health checks and logging

## 📁 Project Structure

```
giftlink-final-project/
├── giftlink-backend/                 # Backend API
│   ├── models/
│   │   └── db.js                    # MongoDB connection
│   ├── routes/
│   │   ├── authRoutes.js           # Authentication routes
│   │   ├── giftRoutes.js           # Gift CRUD operations
│   │   └── searchRoutes.js         # Search & filtering
│   ├── sentiment/
│   │   └── index.js                # NLP sentiment analysis
│   ├── scripts/
│   │   └── seedDatabase.js         # Database seeding
│   ├── app.js                      # Main application
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── giftlink-frontend/               # Frontend React App
│   ├── src/
│   │   └── components/
│   │       ├── LoginPage/
│   │       │   ├── LoginPage.js
│   │       │   └── LoginPage.css
│   │       └── RegisterPage/
│   │           ├── RegisterPage.js
│   │           └── RegisterPage.css
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── .github/
│   ├── workflows/
│   │   └── ci-cd.yml               # CI/CD pipeline
│   └── ISSUE_TEMPLATE/
│       └── user-story.md           # Issue template
├── user-stories/
│   └── user-stories.md             # Project user stories
├── docker-compose.yml              # Multi-container setup
└── README.md
```

## 🚀 Installation

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Git

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/giftlink-final-project.git
   cd giftlink-final-project
   ```

2. **Backend Setup**
   ```bash
   cd giftlink-backend
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   npm run seed  # Seed database with sample data
   npm run dev   # Start development server
   ```

3. **Frontend Setup**
   ```bash
   cd ../giftlink-frontend
   npm install
   cp .env.example .env
   # Edit .env with your API URL
   npm start     # Start React development server
   ```

### Docker Setup

1. **Using Docker Compose**
   ```bash
   docker-compose up -d
   ```

2. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - MongoDB: localhost:27017

## 📖 Usage

### Demo Credentials
- **Demo User**: demo@giftlink.com / demo123
- **Admin User**: admin@giftlink.com / admin123

### API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

#### Gifts
- `GET /api/gifts` - Get all gifts
- `GET /api/gifts/:id` - Get gift by ID
- `POST /api/gifts` - Create new gift
- `PUT /api/gifts/:id` - Update gift
- `DELETE /api/gifts/:id` - Delete gift

#### Search
- `GET /api/gifts/search` - Search gifts with filters
- `GET /api/gifts/search/categories` - Get all categories
- `GET /api/gifts/search/tags` - Get all tags

#### Sentiment Analysis
- `POST /api/sentiment/analyze` - Analyze text sentiment
- `POST /api/sentiment/analyze-gift` - Gift-specific sentiment analysis

## 📚 API Documentation

Visit the API documentation at: https://giftlink-api.herokuapp.com/api/docs

### Sample Request
```javascript
// Register a new user
const response = await fetch('/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    username: 'johndoe',
    email: 'john@example.com',
    password: 'securepassword',
    firstName: 'John',
    lastName: 'Doe'
  })
});
```

## 🚀 Deployment

### CI/CD Pipeline

The project includes a comprehensive CI/CD pipeline with:

- **Automated Testing**: Unit tests, integration tests, E2E tests
- **Code Quality**: ESLint, security scanning
- **Deployment**: Automatic deployment to staging and production
- **Monitoring**: Health checks and notifications

### Deployment Screenshots

#### CI/CD Pipeline Status
![CI/CD Pipeline](https://via.placeholder.com/800x400/2196F3/FFFFFF?text=CI%2FCD+Pipeline+Screenshot)

#### Production Deployment
![Production Deployment](https://via.placeholder.com/800x400/4CAF50/FFFFFF?text=Production+Deployment+Screenshot)

### Environment Variables

#### Backend (.env)
```env
NODE_ENV=production
MONGODB_URI=your-mongodb-uri
JWT_SECRET=your-jwt-secret
FRONTEND_URL=https://your-frontend-domain.com
```

#### Frontend (.env)
```env
REACT_APP_API_URL=https://your-backend-domain.com
REACT_APP_APP_NAME=GiftLink
```

## 📊 Database Schema

### Gifts Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  category: String,
  price: Number,
  imageUrl: String,
  tags: [String],
  rating: Number,
  reviewCount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Users Collection
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  firstName: String,
  lastName: String,
  role: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing

### Backend Tests
```bash
cd giftlink-backend
npm test              # Run unit tests
npm run test:coverage # Run with coverage
npm run lint          # Code linting
```

### Frontend Tests
```bash
cd giftlink-frontend
npm test              # Run React tests
npm run lint          # Code linting
```

### E2E Tests
```bash
npx cypress run       # Run end-to-end tests
```

## 👥 Contributing

### User Stories & Issues

The project uses GitHub Issues with custom templates. See [user stories](./user-stories/user-stories.md) for planned features.

#### Labels:
- `new` - New feature requests
- `backlog` - Ready for development  
- `technical debt` - Code improvements needed
- `icebox` - Future considerations

### Development Workflow

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

### Code Quality

- Follow ESLint configuration
- Write tests for new features
- Update documentation
- Use conventional commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Email**: support@giftlink.com
- **Issues**: [GitHub Issues](https://github.com/yourusername/giftlink-final-project/issues)
- **Documentation**: [API Docs](https://giftlink-api.herokuapp.com/api/docs)

## 🙏 Acknowledgments

- **Natural.js** for sentiment analysis capabilities
- **MongoDB** for flexible document storage
- **React** for the component-based UI
- **Express.js** for the robust API framework
- **GitHub Actions** for CI/CD automation

---

**Built with ❤️ by the GiftLink Team**