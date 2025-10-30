export interface SpotifyArtist {
  id: string;
  name: string;
  images: { url: string; height: number; width: number }[];
  genres: string[];
  followers: { total: number };
}

const API_BASE_URL = 'http://localhost:8080'; // Changed from 127.0.0.1 to localhost

export async function getSpotifyToken(): Promise<string> {
  try {
    console.log('Attempting to fetch token from:', `${API_BASE_URL}/api/token`);
    const tokenRes = await fetch(`${API_BASE_URL}/api/token`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      mode: 'cors',
    });

    console.log('Token response status:', tokenRes.status);
    
    if (!tokenRes.ok) {
      const text = await tokenRes.text();
      console.error('Token response body:', text);
      throw new Error(`Failed to get token: ${tokenRes.statusText}`);
    }

    const data = await tokenRes.json();
    console.log('Token response data:', { hasToken: !!data.access_token });
    
    if (!data.access_token) {
      throw new Error('No access token received');
    }
    return data.access_token;
  } catch (error) {
    console.error('Error getting Spotify token:', error);
    throw new Error('Failed to get Spotify access token. Please check if the backend server is running.');
  }
}

export async function getArtistData(artistId: string): Promise<SpotifyArtist> {
  const access_token = await getSpotifyToken();
  
  const artistRes = await fetch(`https://api.spotify.com/v1/artists/${artistId}`, {
    headers: { Authorization: `Bearer ${access_token}` },
  });

  if (!artistRes.ok) {
    throw new Error(`Failed to fetch artist data: ${artistRes.statusText}`);
  }

  return artistRes.json();
}

export async function getMultipleArtists(artistIds: string[]): Promise<SpotifyArtist[]> {
  if (artistIds.length === 0) return [];
  
  try {
    const access_token = await getSpotifyToken();
    const idsParam = artistIds.join(',');
    
    const response = await fetch(`https://api.spotify.com/v1/artists?ids=${idsParam}`, {
      headers: { 
        Authorization: `Bearer ${access_token}`,
        'Content-Type': 'application/json'
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch artists data: ${response.statusText}`);
    }

    const data = await response.json();
    if (!data.artists) {
      throw new Error('Invalid response from Spotify API');
    }

    return data.artists;
  } catch (error) {
    console.error('Error fetching multiple artists:', error);
    throw error;
  }
}