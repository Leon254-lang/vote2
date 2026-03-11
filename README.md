# Modern Voting System

A modern, secure voting system built with React, Node.js, Express, and MongoDB.

## Project Structure

```
vote2/
├── backend/          (Express.js + MongoDB)
│   ├── controllers/  (Business logic)
│   ├── middleware/   (Auth, validation)
│   ├── models/       (Mongoose schemas)
│   ├── routes/       (API routes)
│   ├── server.js     (Main server file)
│   ├── package.json
│   └── .env
└── frontend/         (React.js)
    ├── public/
    ├── src/
    │   ├── components/
    │   ├── api.js
    │   ├── App.jsx
    │   └── index.jsx
    └── package.json
```

## Features

### Backend
- ✅ User Authentication (JWT-based)
- ✅ Election Management (Create, Update, Delete)
- ✅ Candidate Management
- ✅ Vote Casting & Tracking
- ✅ Results Calculation
- ✅ Admin Controls
- ✅ Role-based Access Control

### Frontend
- ✅ User Registration & Login
- ✅ View Elections
- ✅ Cast Votes
- ✅ View Results
- ✅ User Dashboard
- ✅ Admin Panel (Coming)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Elections
- `GET /api/elections` - Get all elections
- `GET /api/elections/:id` - Get election details
- `POST /api/elections` - Create election (Admin)
- `PUT /api/elections/:id` - Update election (Admin)
- `DELETE /api/elections/:id` - Delete election (Admin)
- `PUT /api/elections/:id/status` - Update status (Admin)

### Candidates
- `GET /api/candidates` - Get all candidates
- `GET /api/candidates/election/:electionId` - Get candidates by election
- `POST /api/candidates` - Add candidate (Admin)
- `PUT /api/candidates/:id` - Update candidate (Admin)
- `DELETE /api/candidates/:id` - Delete candidate (Admin)
- `GET /api/candidates/election/:electionId/results` - Get election results

### Votes
- `POST /api/votes/cast` - Cast a vote
- `GET /api/votes/user/my-votes` - Get user's votes
- `GET /api/votes/election/:electionId/check` - Check if user voted
- `GET /api/votes/election/:electionId` - Get all votes (Admin)
- `DELETE /api/votes/:id` - Delete vote (Admin)

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

4. Start the server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## Database Schema

### User
- name: String
- email: String (unique)
- password: String (hashed)
- role: String (admin/voter)
- hasVoted: Boolean
- timestamps

### Election
- title: String
- description: String
- startDate: Date
- endDate: Date
- status: String (upcoming/ongoing/completed)
- timestamps

### Candidate
- name: String
- party: String
- electionId: ObjectId (ref: Election)
- votes: Number
- timestamps

### Vote
- voterId: ObjectId (ref: User)
- candidateId: ObjectId (ref: Candidate)
- electionId: ObjectId (ref: Election)
- timestamps
- unique index: (voterId, electionId)

## Authentication

The system uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT-based authentication
- ✅ Role-based access control
- ✅ Prevent duplicate voting
- ✅ CORS protection
- ✅ Input validation

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_secret_key
```

## Technologies Used

### Backend
- Express.js - Web framework
- MongoDB & Mongoose - Database
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- CORS - Cross-origin requests

### Frontend
- React.js - UI library
- React Router - Navigation
- Axios - HTTP client
- CSS - Styling

## Future Enhancements

- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Advanced election analytics
- [ ] Audit trail/Logging
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Mobile app
- [ ] WebSocket for real-time updates
- [ ] Data export functionality
- [ ] Election scheduling automation

## Contributing

Please follow these guidelines:
1. Create feature branches
2. Write meaningful commit messages
3. Test before submitting PRs
4. Update documentation

## License

MIT License

## Support

For issues and questions, please create an issue in the repository.
