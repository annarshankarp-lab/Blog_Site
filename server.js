/**
 * Simple Express.js API Server for Blog Read Operations
 * Deploy to Render/Railway/Fly.io
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://annarshankarp_db_user:T9fdgGJYkF4C3hpc@cluster0.lbvxp4z.mongodb.net/blogsite_blogs?retryWrites=true&w=majority';

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:8080',
    'http://blogsite-frontend-annar-1763901538.s3-website.us-east-2.amazonaws.com'
  ],
  credentials: true
}));
app.use(express.json());

// MongoDB connection
let client = null;
let db = null;

async function connectToDatabase() {
  if (db) {
    return db;
  }

  try {
    console.log('Connecting to MongoDB Atlas...');
    client = await MongoClient.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });
    
    db = client.db('blogsite_blogs');
    console.log('✅ Connected to MongoDB Atlas');
    
    return db;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'Blog API Server' });
});

/**
 * GET /api/v1.0/blogsite/blogs/getall
 * Get all blogs
 */
app.get('/api/v1.0/blogsite/blogs/getall', async (req, res) => {
  try {
    const database = await connectToDatabase();
    const blogs = await database.collection('blogs')
      .find({})
      .sort({ timestamp: -1 })
      .toArray();

    console.log(`Found ${blogs.length} blogs`);

    const transformedBlogs = blogs.map(blog => ({
      id: blog._id.toString(),
      blogName: blog.blogName?.trim(),
      category: blog.category,
      article: blog.article,
      authorName: blog.authorName,
      authorEmail: blog.authorEmail,
      timestamp: blog.timestamp ? blog.timestamp.toISOString() : null,
      updatedAt: blog.updatedAt ? blog.updatedAt.toISOString() : null,
      wordCount: blog.wordCount || 0
    }));

    res.json(transformedBlogs);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({
      message: 'Internal server error',
      error: error.message
    });
  }
});

/**
 * GET /api/v1.0/blogsite/blogs/category/:category
 * Get blogs by category
 */
app.get('/api/v1.0/blogsite/blogs/category/:category', async (req, res) => {
  try {
    const category = req.params.category;
    console.log(`Searching for blogs in category: ${category}`);

    const database = await connectToDatabase();
    const blogs = await database.collection('blogs')
      .find({
        category: { $regex: category, $options: 'i' }
      })
      .sort({ timestamp: -1 })
      .toArray();

    console.log(`Found ${blogs.length} blogs in category: ${category}`);

    const transformedBlogs = blogs.map(blog => ({
      id: blog._id.toString(),
      blogName: blog.blogName?.trim(),
      category: blog.category,
      article: blog.article,
      authorName: blog.authorName,
      authorEmail: blog.authorEmail,
      timestamp: blog.timestamp ? blog.timestamp.toISOString() : null,
      updatedAt: blog.updatedAt ? blog.updatedAt.toISOString() : null,
      wordCount: blog.wordCount || 0
    }));

    res.json(transformedBlogs);
  } catch (error) {
    console.error('Error fetching blogs by category:', error);
    res.status(500).json({
      message: 'Internal server error',
      error: error.message
    });
  }
});

// Start server
async function startServer() {
  try {
    await connectToDatabase();
    app.listen(PORT, () => {
      console.log(`🚀 Blog API Server running on port ${PORT}`);
      console.log(`📡 Health check: http://localhost:${PORT}/health`);
      console.log(`📚 Get all blogs: http://localhost:${PORT}/api/v1.0/blogsite/blogs/getall`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, closing MongoDB connection...');
  if (client) {
    await client.close();
  }
  process.exit(0);
});

