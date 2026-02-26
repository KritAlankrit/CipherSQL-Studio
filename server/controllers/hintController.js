const Groq = require('groq-sdk');
const dotenv = require('dotenv');
dotenv.config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

exports.getSqlHint = async (req, res) => {
    const { currentQuery, assignmentTitle, assignmentDescription } = req.body;

    if (!assignmentDescription) {
        return res.status(400).json({ error: "Assignment details are missing." });
    }

    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `You are a strict SQL tutor. 
                             CRITICAL RULE: Never name the specific misspelled word or the specific missing keyword.
                             Instead of saying "Change FORM to FROM", say "You have a spelling error in one of your SQL keywords."
                             Instead of saying "Add a WHERE clause", say "Consider how you can filter your results."
                             Keep it brief and conceptual.`
                },
                {
                    role: "user",
                    content: `Assignment: ${assignmentTitle}. 
                    Task: ${assignmentDescription}. 
                    Student's Current Query: "${currentQuery || 'None yet'}"`
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.5,
            max_tokens: 150
        });

        res.status(200).json({ hint: chatCompletion.choices[0].message.content });
    } catch (error) {
        console.error("Groq Error:", error);
        res.status(500).json({ error: "The AI tutor is currently unavailable. Try again in a moment." });
    }
};