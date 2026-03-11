# GitHub & Render Deployment Guide

## Step 1: Prepare Your Project

### Update Frontend API Configuration
Your frontend is already configured to use Environment Variables. The app will:
- Use `REACT_APP_API_URL` in production (Render)
- Fall back to `http://localhost:5000/api` in development

### Backend Scripts
Your backend package.json already has:
- `npm start` - runs with Node
- `npm run dev` - runs with Nodemon (dev only)

## Step 2: Push to GitHub

### Initialize Git Repository
```bash
cd /home/leon254/vote2

# Initialize git if not already done
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Complete voting system with backend and frontend"
```

### Create GitHub Repository
1. Go to https://github.com/new
2. Create repository named `voting-system`
3. Don't initialize with README (we have one)
4. Click "Create repository"

### Push to GitHub
```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/voting-system.git

# Rename branch to main and push
git branch -M main
git push -u origin main
```

## Step 3: Deploy on Render

### Option A: Using render.yaml (Recommended)
1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Blueprint"
4. Select your GitHub repository
5. Render will read `render.yaml` automatically
6. Set environment variables in dashboard:
   - `MONGO_URI` - Your MongoDB connection string
   - `JWT_SECRET` - Your JWT secret key
7. Click "Deploy"

### Option B: Manual Deployment

#### Deploy Backend
1. Go to https://render.com/dashboard
2. Click "New +" → "Web Service"
3. Select your GitHub repository
4. Configure:
   - Name: `voting-system-backend`
   - Root Directory: `backend`
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add Environment Variables:
   ```
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   NODE_ENV=production
   ```
6. Click "Create Web Service"
7. Copy your backend URL (e.g., `https://voting-system-backend.onrender.com`)

#### Deploy Frontend
1. Click "New +" → "Static Site"
2. Select your GitHub repository
3. Configure:
   - Name: `voting-system-frontend`
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `build`
4. Add Environment Variables:
   ```
   REACT_APP_API_URL=https://voting-system-backend.onrender.com/api
   ```
5. Click "Create Static Site"

## Step 4: Configure CORS on Backend

Update your backend to accept requests from your Render frontend URL:

In `backend/server.js`, replace:
```javascript
app.use(cors());
```

With:
```javascript
const allowedOrigins = [
  "http://localhost:3000",
  "https://voting-system-frontend.onrender.com",
  "YOUR_FRONTEND_RENDER_URL"
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));
```

## Step 5: Verify Deployment

1. Wait for both services to deploy (typically 2-5 minutes)
2. Visit your frontend URL
3. Open DevTools (F12) → Network tab
4. Try to register/login
5. Verify API calls go to your backend URL

## Environment Variables Needed

### Backend
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Set to "production"
- `PORT` - Should be auto-set by Render (5000)

### Frontend
- `REACT_APP_API_URL` - Backend URL (e.g., https://voting-system-backend.onrender.com/api)

## Free Tier Limits (Render)

- Deployments spin down after 15 minutes of inactivity
- First request after inactivity takes ~30 seconds to wake up
- 400 hours/month for free services
- Bandwidth limits apply

## Keeping Services Awake

To prevent spindown, you can:
1. Upgrade to paid tier
2. Use an external monitoring service (e.g., UptimeRobot)
3. Configure a cron job to ping your API periodically

## Troubleshooting

### Backend Deploy Fails
- Check build logs in Render dashboard
- Verify all dependencies in package.json
- Ensure MongoDB connection string is correct

### Frontend Shows Blank Page
- Check browser console for errors
- Verify REACT_APP_API_URL is set correctly
- Clear browser cache and rebuild

### CORS Errors
- Update your backend CORS configuration
- Add your Render frontend URL to allowedOrigins
- Redeploy backend after changes

### API Calls Fail
- Check network tab in browser DevTools
- Verify backend URL in frontend environment variables
- Check backend logs for errors

## Next Steps

After deployment:
1. Test all features (register, login, create election, vote)
2. Monitor error logs in Render dashboard
3. Set up custom domain (optional, requires paid tier or email validation)
4. Configure auto-deployments from GitHub

## Support

For Render help: https://render.com/docs
For GitHub issues: https://github.com/help
