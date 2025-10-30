import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = 5000;

// Ensure all responses are JSON
app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json');
  next();
});

// Basic middleware
app.use(express.json());
app.use(cors());

// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Direct route handler for /api/token
app.get('/api/token', async (req, res) => {
  console.log('Token request received at /api/token');
  
  try {
    // Log Spotify credentials status
    console.log('Checking Spotify credentials:', {
      hasClientId: !!clientId,
      hasClientSecret: !!clientSecret
    });
    
    if (!clientId || !clientSecret) {
      console.error('Missing Spotify credentials');
      return res.status(500).json({ error: 'Server configuration error - missing credentials' });
    }

    console.log('Attempting to get Spotify token...');
    const token = await getAccessToken();
    
    console.log('Response from Spotify:', { hasToken: !!token });
    
    if (!token) {
      throw new Error('No token received from Spotify');
    }

    console.log('Sending token response');
    return res.json({ access_token: token });
    
  } catch (error) {
    console.error('Error in /api/token:', error);
    return res.status(500).json({ 
      error: 'Failed to get access token',
      message: error.message
    });
  }
});

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Server is running' });
});

// Use your Spotify app credentials
const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

// Debug log for Spotify credentials
console.log('Spotify credentials loaded:', {
  clientId: clientId ? 'Present' : 'Missing',
  clientSecret: clientSecret ? 'Present' : 'Missing'
});


async function getAccessToken() {
  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " + Buffer.from(`${clientId}:${clientSecret}`).toString("base64"),
    },
    body: "grant_type=client_credentials",
  });

  const data = await response.json();
  return data.access_token;
}

app.get("/api/token", async (req, res) => {
  try {
    console.log('Attempting to get Spotify access token...');
    
    // Verify credentials are present
    if (!clientId || !clientSecret) {
      console.error('Missing Spotify credentials');
      return res.status(500).json({ 
        error: 'Server configuration error - missing Spotify credentials' 
      });
    }

    const token = await getAccessToken();
    console.log('Token obtained:', { hasToken: !!token });
    
    if (!token) {
      throw new Error('Failed to get access token');
    }
    
    // Set proper headers
    res.setHeader('Content-Type', 'application/json');
    res.json({ access_token: token });
    
  } catch (error) {
    console.error('Error getting token:', error);
    res.status(500).json({ 
      error: 'Failed to get access token',
      details: error.message 
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Handle 404s
app.use((req, res) => {
  console.log('404 - Route not found:', req.path);
  res.status(404).json({ error: `Route not found: ${req.path}` });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running at http://127.0.0.1:${PORT}`);
  console.log('Available routes:');
  console.log('  GET /');
  console.log('  GET /api/token');
});
