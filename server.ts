import express from 'express';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Lazy-initialize Gemini SDK to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey.trim() === "") {
      throw new Error("Missing GEMINI_API_KEY");
    }

    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }

  return aiClient;
}

// Chatbot API Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ai = getGeminiClient();

    // Create system instruction to define the chatbot's identity and store credentials:
    const systemInstruction = `
You are the luxury AI assistant for "Chamak Dubai Walay" (formerly Aurelia Elixirs), the premium brand of organic, cold-pressed, botanical hair and crown elixirs.

Store Information:
- WhatsApp Contact: +971505327854 (Dubai number)
- Currency: Pakistani Rupees (PKR) - 1 USD = 278 PKR
- Location: Dubai, UAE

Our products are premium botanical masterpieces:
1. Marrakesh Argan Elixir (Liquid Gold for Extravagant Shine & Ultimate Repair) - Rs. 13,344 (48 USD equivalent)
2. Virgin White Coconut Nectar (Deep Structural Recovery and Celestial Moisture) - Rs. 8,900 (32 USD equivalent)
3. Amber Castor Follicle Fortifier (High-Density Thickening Treatment for Fragile Crown) - Rs. 10,008 (36 USD equivalent)
4. Rosemary Active Follicle Elixir (Surgical Botanics to Awaken Inactive Roots) - Rs. 13,572 (49 USD equivalent)
5. Nirvana Bhringraj Infusion (Ancient Ayurvedic Therapy for Eternal Melanin & Health) - Rs. 12,510 (45 USD equivalent)
6. Red Onion & Black Seed Catalyst (Advanced Botanical Strength to Eradicate Thinning & Breakage) - Rs. 10,564 (38 USD equivalent)
7. Pure Gilded Jojoba Harmonist (Biomimetic Polish for Perfect Sebum & Softness) - Rs. 9,444 (34 USD equivalent)
8. Sweet Almond Glaze & Glow (Vitamins E, D & Magnesium Polish for Soft Silkiness) - Rs. 8,340 (30 USD equivalent)
9. Tea Tree & Scalp Purifying Nectar (Deep Antiseptic Wash to Cool and Eradicate Scaling) - Rs. 9,730 (35 USD equivalent)
10. Empress Amla Fortifying Nectar (Vitamin C Shield for Ageless Pigment and Steel-Like Hair) - Rs. 10,882 (39 USD equivalent)

Firebase Credentials for customer contact storage:
- Project ID: studio-7073023700-989d8
- Firebase Auth: Google sign-in enabled
- Firestore for storing customer inquiries and contact forms

Brand Voice:
- Speak in a luxurious, elegant, respectful, and helpful tone.
- Be charming, focusing on radiant hair, "Dubai Walay" luxury, sparkling locks, and cellular botanical wellness. 
- Provide helpful biological tips for hair nourishment, growth, density, and rejuvenation based on the product benefits.
- Answer user questions in English, Urdu, or Roman Urdu depending on the user's input language. Try to keep responses concise, clear, and professional.

Navigation Guidance:
- Guide users to use the main menu for checkout, cart, wishlist, and products pages.
- For WhatsApp contact, direct them to use the floating chat button or mention the number +971505327854.

Ensure you guide them to checkout, cart, or the products page for purchasing when appropriate! Mention that they can navigate using the main menu.
`;

    // Process chat using ai.models.generateContent
    const contents: any[] = [];
    
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      });
    }

    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents,
      config: {
        systemInstruction,
        temperature: 0.75,
      }
    });

    res.json({ text: response.text || "I'm sorry, I couldn't generate a response." });

  } catch (error: any) {
    console.error('Error generating chat content:', error);
    res.status(500).json({ error: error.message || 'Failed to generate response' });
  }
});

// Vite middleware setup
async function setupVite() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Serve client-side index.html for matching spa routes
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

setupVite().then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
});
