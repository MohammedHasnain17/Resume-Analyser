const { GoogleGenerativeAI } = require("@google/generative-ai");

async function test() {
  const genAI = new GoogleGenerativeAI("AIzaSyD7E9KtIn1aSt-20lWEgYTfMf28EZ3GJxo");
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const result = await model.generateContent("Say hello in one word.");
  console.log("✅ Success:", result.response.text());
}

test().catch((err) => console.error("❌ Error:", err.message));