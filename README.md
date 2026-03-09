# 🌌 Sovereign AI Command Center

A high-performance, completely offline, full-stack AI interface built to run local Large Language Models (LLMs) securely on personal hardware. 

This project bypasses traditional cloud-based AI API subscriptions by bridging a custom React frontend with a local instance of the Qwen 2.5 Coder model via Ollama. It features a hyper-sleek, zero-latency dark UI built with Tailwind CSS v4 and a custom React parser for rendering crash-proof, syntax-highlighted code blocks.

![Sovereign AI UI](./ui-screenshot.jpg)

## 🚀 Key Features

* **100% Data Sovereignty:** All prompts and generation happen locally. Zero telemetry, zero cloud reliance, and complete privacy.
* **Modern Stack Architecture:** Decoupled Node/Express backend and a Vite/React frontend.
* **Custom Code Renderer:** Replaced brittle third-party markdown syntax packages with a native, crash-proof React string-parsing engine for code blocks.
* **Sleek UI/UX:** VS-Code inspired dark theme tailored for developers, featuring auto-scrolling, dynamic loading states, and Lucide icons.

## 🛠️ Tech Stack

* **Frontend:** React, Vite, Tailwind CSS v4, Lucide React
* **Backend:** Node.js, Express, CORS
* **AI & Engine:** Ollama, Qwen 2.5 Coder (7B Parameter)
* **Environment:** Built and optimized on Arch Linux / Wayland (Hyprland)

## 🎮 How to Use It (Local Setup)

To run this command center on your own hardware, you must have [Ollama](https://ollama.com/) installed and running locally.

### 1. Initialize the AI Brain
Pull the default Qwen 2.5 Coder model to your machine:
```bash
ollama run qwen2.5-coder:latest
