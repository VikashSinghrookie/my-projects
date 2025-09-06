// --- Step 1: Import all the necessary packages ---
// 'dotenv' is used to load our secret API key from the .env file
require('dotenv').config();
// 'express' is the framework for our web server
const express = require('express');
// 'cors' is a middleware to allow cross-origin requests (for connecting frontend)
const cors = require('cors');
// 'multer' is a middleware that helps us handle file uploads
const multer = require('multer');
// This is the official Google AI SDK for JavaScript
const { GoogleGenerativeAI } = require('@google/generative-ai');
// NEW: Import libraries to parse PDF and DOCX files
const pdf = require('pdf-parse');
const mammoth = require('mammoth');


// --- Step 2: Basic Setup ---
// Create an instance of the express app
const app = express();
// Define the port number our server will run on. 3000 is a common choice.
const PORT = 3000;

// --- Step 2a: Enable CORS ---
// This is the crucial line that allows your frontend to talk to this backend.
app.use(cors());

// This allows our server to handle JSON data in requests, which is very common.
app.use(express.json());

// Initialize multer. We'll use 'memoryStorage' to temporarily hold the uploaded file in memory.
const upload = multer({ storage: multer.memoryStorage() });


// --- Step 3: Initialize the Google Generative AI Client ---
const geminiApiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(geminiApiKey);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });


// --- Step 4: In-Memory Storage ---
let documentText = "";


// --- Step 5: Define the API Endpoints ---

/*
 * Endpoint 1: /summarize
 * Method: POST
 * Description: Accepts a file upload (txt, pdf, docx, png, jpg), extracts text, and returns a summary.
 */
app.post('/summarize', upload.single('document'), async (req, res) => {
    console.log("Received a request to /summarize");

    if (!req.file) {
        return res.status(400).json({ error: "No file uploaded. Please upload a file." });
    }

    try {
        let uploadedText;
        console.log(`Processing file of type: ${req.file.mimetype}`);

        // --- MODIFICATION: Handle Text, PDF, and DOCX files ---
        if (req.file.mimetype === 'application/pdf') {
            const data = await pdf(req.file.buffer);
            uploadedText = data.text;
        } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            const result = await mammoth.extractRawText({ buffer: req.file.buffer });
            uploadedText = result.value;
        } else if (req.file.mimetype === 'text/plain') {
            uploadedText = req.file.buffer.toString('utf-8');
        } 
        // --- NEW: Handle Image files ---
        else if (req.file.mimetype === 'image/png' || req.file.mimetype === 'image/jpeg') {
            const imagePart = {
                inlineData: {
                    data: req.file.buffer.toString("base64"),
                    mimeType: req.file.mimetype,
                },
            };
            
            // MODIFICATION: New, more expressive prompt for images
            const prompt = `You are LegalAI, a friendly and modern AI legal assistant. Your goal is to make legal documents easy for anyone to understand.
            First, perform OCR to extract all text from the following image.
            Then, analyze the extracted text and provide a summary in the structured, expressive format below. If there is no legible text, respond only with 'No text was found in the image.'

            Use this exact markdown structure, including the emojis:
            ### 📜 Document Overview
            A brief, one-sentence summary of the document's purpose.

            ### ✅ Key Takeaways for You
            - A bulleted list of the 2-3 most critical points the user must know.

            ### ⚠️ Points of Attention
            - A bulleted list of potential risks, strict obligations, or items needing careful review. Start each point with a bolded label (e.g., **Confidentiality:**).

            ### 🗓️ Important Deadlines
            - List any specific dates or timeframes. If none, state: "No specific deadlines were mentioned."

            ### 💬 In Simple Terms...
            A simple, one-paragraph analogy or "plain English" explanation of the document's core purpose.`;
            
            const result = await model.generateContent([prompt, imagePart]);
            const response = await result.response;
            const summary = response.text();

            // For images, the summary itself becomes the document text for follow-up questions.
            documentText = summary; 
            
            console.log("Successfully generated a summary from image.");
            // Since we already have the summary, we can send it back directly.
            return res.json({ summary: summary });

        } else {
            return res.status(400).json({ error: "Unsupported file type. Please upload a .txt, .pdf, .docx, .png, or .jpg file." });
        }
        
        documentText = uploadedText;
        console.log("Successfully extracted text from the file.");

        // MODIFICATION: New, more expressive prompt for text documents
        const textPrompt = `You are LegalAI, a friendly and modern AI legal assistant. Your goal is to make legal documents easy for anyone to understand. Analyze the following document and provide a summary in a structured, expressive, and easy-to-read format.

        Use this exact markdown structure, including the emojis:
        ### 📜 Document Overview
        A brief, one-sentence summary of the document's purpose.

        ### ✅ Key Takeaways for You
        - A bulleted list of the 2-3 most critical points the user must know.

        ### ⚠️ Points of Attention
        - A bulleted list of potential risks, strict obligations, or items needing careful review. Start each point with a bolded label (e.g., **Confidentiality:**).

        ### 🗓️ Important Deadlines
        - List any specific dates or timeframes. If none, state: "No specific deadlines were mentioned."

        ### 💬 In Simple Terms...
        A simple, one-paragraph analogy or "plain English" explanation of the document's core purpose.
        
        ---DOCUMENT TEXT---
        ${documentText}
        ---END DOCUMENT TEXT---`;

        const result = await model.generateContent(textPrompt);
        const response = await result.response;
        const summary = response.text();

        console.log("Successfully generated a summary.");
        res.json({ summary: summary });

    } catch (error) {
        console.error("Error during summarization:", error);
        res.status(500).json({ error: "Failed to process the document. It might be corrupted or in an unexpected format." });
    }
});


/*
 * Endpoint 2: /ask
 * Method: POST
 * Description: Accepts a question and uses the previously uploaded document text to answer it.
 */
app.post('/ask', async (req, res) => {
    console.log("Received a request to /ask");

    const { question } = req.body;

    if (!question) {
        return res.status(400).json({ error: "No question provided. Please send a question." });
    }

    if (!documentText) {
        return res.status(400).json({ error: "No document has been uploaded yet. Please upload a document first." });
    }

    try {
        // MODIFICATION: Clearer, more conversational prompt for answering questions
        const prompt = `You are LegalAI, a helpful and precise legal assistant. Answer the user's question based *strictly* on the document context provided.
        - Analyze the context to find the most relevant information.
        - Provide a clear and concise answer.
        - If the information is not present, you MUST respond with: "I couldn't find a specific answer to your question in the document provided."

        ---DOCUMENT CONTEXT START---
        ${documentText}
        ---DOCUMENT CONTEXT END---

        User's Question: "${question}"`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const answer = response.text();

        console.log("Successfully generated an answer.");
        res.json({ answer: answer });

    } catch (error) {
        console.error("Error during question answering:", error);
        res.status(500).json({ error: "Failed to get an answer. Please try again." });
    }
});


// --- Step 6: Start the Server ---
app.listen(PORT, () => {
    console.log(`Server is running and listening on http://localhost:${PORT}`);
});

