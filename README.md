# BotifyAI

BotifyAI is a multi-tenant AI chatbot platform that allows businesses to create and embed their own AI-powered customer support assistant into any website using a simple script tag.

Live URL:  
https://botify-ai-nine.vercel.app

---

## 🚀 Overview

BotifyAI is designed to help offline and online businesses extend their support system using AI.  
Each business owner can configure their chatbot with their own business knowledge, and then embed it into their website using a single script.

The chatbot automatically responds based on the business configuration provided by the owner.

---

## ✨ Features

- Multi-tenant architecture (each owner has isolated configuration)
- AI-powered customer support
- Script-based embed system
- Language detection (Hindi / English responses)
- Secure authentication using Scalekit
- Modern UI built with Next.js + TypeScript
- MongoDB-based configuration storage
- CORS-enabled API for external embed usage

---

## 🧠 How It Works

1. Business owner logs in using Scalekit authentication.
2. Owner configures:
   - Business Name
   - Support Email
   - Business Knowledge
3. The system generates a unique embed script.
4. Owner adds the script to their website.
5. Chatbot loads automatically and connects to the configured business logic.

---

## 🔐 Authentication

Authentication is handled using **Scalekit**.

- Secure login
- Token validation
- Session handling
- Middleware-based route protection

Only authenticated users can:
- Configure chatbot settings
- Access dashboard
- Generate embed scripts

---

## 🛠 Tech Stack

Frontend:
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

Backend:
- Next.js API Routes
- MongoDB (Mongoose)

Authentication:
- Scalekit

AI:
- Google Gemini API

Deployment:
- Vercel

