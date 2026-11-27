import Groq from "groq-sdk";

const groqApiKey = import.meta.env.VITE_GROQ_API_KEY;

const groq = new Groq({
  apiKey: groqApiKey,
  dangerouslyAllowBrowser: true,
});

console.log(
  "Groq API Key Status:",
  groqApiKey ? "Configured" : "Missing"
);

// Timeout wrapper
const withTimeout = (promise, timeoutMs = 30000) => {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(
        () =>
          reject(
            new Error(
              "Request timeout - AI service took too long to respond"
            )
          ),
        timeoutMs
      )
    ),
  ]);
};

export const chatSession = {
  sendMessage: async (prompt) => {
    try {
      if (!groqApiKey) {
        throw new Error("Groq API key not configured");
      }

      console.log("Using Groq AI for generation...");

      const completion = await withTimeout(
        groq.chat.completions.create({
          messages: [
            {
              role: "user",
              content: `
              Return ONLY valid JSON.
              Do not use markdown.
              Do not use \`\`\`json.
              Do not add explanations.

              ${prompt}
              `,
            },
          ],
          model: "llama-3.3-70b-versatile",
          temperature: 1,
          max_tokens: 4096,
        }),
        30000
      );

      console.log("✓ Groq generation successful");

      return {
        response: {
          text: () =>
            completion?.choices?.[0]?.message?.content || "",
        },
      };
    } catch (error) {
      console.error("Groq Error:", error);
      throw error;
    }
  },
};

export const GetCityInsights = async (cityName) => {
  try {
    const prompt = `Provide detailed local insights about ${cityName} in JSON format with the following structure:

{
  "famousFor": "What the city is most famous for",
  "icon": "Single emoji",
  "description": "2-3 sentence description",
  "mustTry": ["Food 1", "Food 2"],
  "traditions": ["Tradition 1", "Tradition 2"],
  "history": "Short historical background",
  "shopping": ["Item 1", "Item 2"]
}

Return only valid JSON.`;

    const result = await chatSession.sendMessage(prompt);
    const text = result.response.text();

    return JSON.parse(text);
  } catch (error) {
    console.error("Error getting city insights:", error);
    return null;
  }
};