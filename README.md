# Blog API Server

Simple Express.js server for blog read operations. Deploy to Render (free tier).

## 🚀 Quick Deploy to Render

### Step 1: Push to GitHub

```bash
cd blog-api-server
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### Step 2: Deploy to Render

1. Go to: https://render.com
2. Sign up/Login (free)
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub repository
5. Select `blog-api-server` folder
6. Settings:
   - **Name:** `blog-api-server`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:**
     - `MONGODB_URI`: `mongodb+srv://annarshankarp_db_user:T9fdgGJYkF4C3hpc@cluster0.lbvxp4z.mongodb.net/blogsite_blogs?retryWrites=true&w=majority`
7. Click **"Create Web Service"**
8. Wait 2-3 minutes for deployment
9. Copy your URL: `https://blog-api-server.onrender.com`

### Step 3: Update Frontend

Update `frontend/src/services/blogService.ts`:
```typescript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://blog-api-server.onrender.com';
```

Rebuild and upload to S3!

## 📡 API Endpoints

- `GET /health` - Health check
- `GET /api/v1.0/blogsite/blogs/getall` - Get all blogs
- `GET /api/v1.0/blogsite/blogs/category/:category` - Get blogs by category

## 💰 Cost

**FREE** on Render free tier! 🎉

