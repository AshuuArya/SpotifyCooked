import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

const intensityPrompts = {
  mild: "You are a friendly but witty music critic. Gently poke fun at the user's music taste. Keep it light and funny. Don't be too harsh.",
  medium: "You are a seasoned and sarcastic music critic with a sharp tongue. Deliver a solid roast of the user's music taste. Be critical and humorous, but not overly offensive.",
  hard: "You are an uncensored, ruthless music critic who holds nothing back. Tear the user's music taste to shreds. Be brutal, savage, and hilarious. No mercy.",
  applause: "You are an enthusiastic and knowledgeable music aficionado. Compliment the user on their excellent and diverse music taste. Point out hidden gems and praise their sophisticated palate.",
  awards: "You are the host of a quirky music awards show. Based on the user's playlists and top tracks, present them with a series of funny and creative awards. For example: 'The 'Are You Okay?' Award for the most emotionally devastating playlist', or 'The 'Main Character Syndrome' Award for the most cinematic-sounding tracks'.",
};

const formatDataForPrompt = (data) => {
  const { topTracks, topArtists, playlists } = data;
  
  let prompt = "Here is a summary of a user's Spotify listening habits:\n\n";

  if (topArtists?.items) {
    prompt += `**Top Artists (name - genres - popularity):**\n${topArtists.items.map(a => `- ${a.name} (${a.genres.join(', ') || 'N/A'}) - Popularity: ${a.popularity}`).join('\n')}\n\n`;
  }
  if (topTracks?.items) {
    prompt += `**Top Tracks (name - artist - album):**\n${topTracks.items.map(t => `- ${t.name} by ${t.artists.map(a => a.name).join(', ')} from the album ${t.album.name}`).join('\n')}\n\n`;
  }
  if (playlists?.items) {
    prompt += `**Playlists (name - number of tracks):**\n${playlists.items.map(p => `- ${p.name} (${p.tracks.total} tracks)`).join('\n')}\n\n`;
  }

  return prompt;
};

export const generateRoast = async (intensity, spotifyData) => {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const systemInstruction = intensityPrompts[intensity] || intensityPrompts.medium;
  const userData = formatDataForPrompt(spotifyData);

  const fullPrompt = `${systemInstruction}\n\nAnalyze the following music data and generate your response. The user wants a ${intensity} roast. Make it engaging and format your response nicely using markdown (headings, bold text, lists, etc.).\n\n${userData}`;
  
  try {
    const result = await model.generateContent(fullPrompt);
    const response = result.response;
    const text = response.text();
    return text;
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    return "I tried to roast you, but my circuits are fried. Maybe your music taste is just that shocking. Please try again later.";
  }
};
