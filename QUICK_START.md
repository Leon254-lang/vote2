# Quick Start - GitHub & Render Deployment

## 1️⃣ Push to GitHub

```bash
cd /home/leon254/vote2

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Voting system project"

# Add remote (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/voting-system.git
git branch -M main
git push -u origin main
```

## 2️⃣ Deploy on Render

### Option A: One-Click (Recommended)
1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Blueprint"
4. Select your `voting-system` repository
5. Set these environment variables:
   - `MONGO_URI` = Your MongoDB connection string
   - `JWT_SECRET` = Your JWT secret
   - `FRONTEND_URL` = Your frontend Render URL (add after first deploy)
6. Click "Deploy"

### Option B: Manual Setup
Deploy Backend:
- New Web Service → Connect GitHub → voting-system
- Root Directory: `backend`
- Runtime: Node
- Build: `npm install`
- Start: `npm start`

Deploy Frontend:
- New Static Site → Connect GitHub → voting-system
- Root Directory: `frontend`
- Build: `npm install && npm run build`
- Publish: `build`
- Add `REACT_APP_API_URL` = Your backend Render URL + `/api`

## 3️⃣ After Deployment

Your URLs will look like:
- Backend: `https://voting-system-backend.onrender.com`
- Frontend: `https://voting-system-frontend.onrender.com`

## 📝 Important Environment Variables

Add to Render dashboard:

**Backend:**
```
MONGO_URI=mongodb+srv://vote1:vote123@cluster0.bigehhp.mongodb.net/?appName=Cluster0
JWT_SECRET=supersecretkey
FRONTEND_URL=https://your-frontend-url.onrender.com
NODE_ENV=production
```

**Frontend:**
```
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
```

## ✅ Test Your Deployment

1. Visit your frontend URL
2. Register a new account
3. Login
4. Check if elections load from backend
5. Open DevTools → Network tab to verify API calls

## ⚠️ Common Issues

| Issue | Solution |
|-------|----------|
| CORS Error | Update `FRONTEND_URL` in backend env vars |
| Blank Page | Clear cache, check `REACT_APP_API_URL` |
| API Calls Fail | Verify backend is running, check MongoDB |
| Service Spins Down | Normal on free tier, first request takes ~30s |

## 📚 Full Guide

See `DEPLOYMENT.md` for detailed instructions and troubleshooting.
