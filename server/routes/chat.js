import express from "express";
import axios from "axios";
import jwt from "jsonwebtoken";

const router = express.Router();
const MEMORY_SERVICE_URL = "http://localhost:8000";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

// Simple auth middleware — extracts user id from JWT
function getUserId(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return null;
  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  return decoded.id;
}

// Call Groq LLM directly for chat replies
async function askLLM(messages) {
  const res = await axios.post(
    GROQ_URL,
    {
      model: "llama-3.3-70b-versatile",
      messages,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );
  return res.data.choices[0].message.content;
}

router.post("/", async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: "Not logged in" });

    const { message } = req.body;

    // Step 1: Ask LLM to classify — is this a fact to remember?
    const classifyPrompt = `Does this message contain a personal health/allergy/diet fact the user is stating about themselves? 
Message: "${message}"
Reply with ONLY "YES" or "NO".`;

    const classification = await askLLM([{ role: "user", content: classifyPrompt }]);

    if (classification.trim().toUpperCase().includes("YES")) {
      // Save fact to memory
      await axios.post(`${MEMORY_SERVICE_URL}/remember`, {
        user_id: userId,
        fact: message,
      });

      const reply = "Got it, I'll remember that! Let me know if you'd like a dish recommendation anytime.";
      return res.json({ reply });
    }

    // Step 2: Otherwise, treat as a question — recall relevant facts
    const recallRes = await axios.post(`${MEMORY_SERVICE_URL}/recall`, {
      user_id: userId,
      query: message,
    });

    const memoryContext = JSON.stringify(recallRes.data.result);

    // Step 3: Ask LLM to answer using memory context
   const finalPrompt = `You are a restaurant assistant. Follow these rules strictly:
1. ONLY use the facts listed below — do not assume or add any other allergy/diet/health facts not explicitly listed.
2. If no relevant facts are found below, say you don't have any dietary info on file yet and ask the user to share it.
3. Keep the reply short and natural.

Known facts about this user (from memory): ${memoryContext || "None found."}

User's question: "${message}"`;

    const reply = await askLLM([{ role: "user", content: finalPrompt }]);

    res.json({ reply });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

export default router;