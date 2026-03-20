# AI Text Summarizer CLI

## 📌 Overview

This is a lightweight command-line tool that converts unstructured text into a structured summary using an LLM.

The tool extracts:

* One-sentence summary
* Three key points
* Sentiment (positive / neutral / negative)
* Confidence score

The focus of this project is clean design, reliable output, and clear prompt engineering rather than building a large system.

---

## ⚙️ Tech Stack

* Node.js
* OpenRouter API (LLM provider)
* dotenv (environment variables)

---

## 🚀 Features

### ✅ Core Features

* Accepts input as:

  * Direct text from CLI
  * File input (`.txt`)
* Generates:

  * Summary
  * Key points
  * Sentiment

---

### ✅ Extensions Implemented

#### 1. Batch Processing

Process multiple inputs at once:

```bash
node index.js file1.txt file2.txt "some text"
```

---

#### 2. Confidence Score

A heuristic confidence score is calculated based on:

* Output completeness
* Structure correctness
* Valid sentiment label

This helps estimate the reliability of the LLM response.

---

#### 3. Output Modes

* `--simple` → shows only summary
* Default → full structured output

Example:

```bash
node index.js "AI is powerful" --simple
```

---

## 🔑 API Used

This project uses **OpenRouter (free LLM API)** instead of OpenAI.

### Why OpenRouter?

* No billing required
* Easy access to multiple models
* Suitable for quick prototyping

---

## 🛠️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd ai-text-summarizer
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Create `.env` file

Create a file named `.env` in the root folder:

```env
OPENROUTER_API_KEY=your_api_key_here
```

👉 Get your free API key from: https://openrouter.ai

---

## ▶️ Usage

### 🔹 Text Input

```bash
node index.js "AI is transforming industries"
```

---

### 🔹 File Input

```bash
node index.js sample.txt
```

---

### 🔹 Batch Processing

```bash
node index.js sample.txt "Another input"
```

---

### 🔹 Simple Mode

```bash
node index.js "AI is great" --simple
```

---

## 📊 Example Output

```
Summary:
AI is transforming industries while raising concerns about job displacement.

Key Points:
1. Automates tasks efficiently
2. Improves decision-making
3. Raises employment concerns

Sentiment:
neutral

Confidence:
90%
```

---

## 🧠 Prompt Design

The prompt enforces a strict JSON structure:

* Ensures consistent output format
* Reduces parsing errors
* Limits model creativity to structured extraction

This improves reliability when working with LLMs.

---

## ⚠️ Error Handling

The application handles:

* Empty input
* Missing API key
* API failures
* Invalid JSON responses from LLM

Errors are displayed clearly without crashing the program.

---

## ⚖️ Trade-offs & Decisions

* Used CLI instead of web UI → faster and simpler
* Used heuristic confidence instead of model-based scoring
* Limited schema to required fields → avoids complexity
* Focused on prompt quality rather than UI design

---

## 🔮 Future Improvements

* Web UI (React-based interface)
* File upload support
* Custom output schema
* Confidence using model probabilities

---

## 📌 Notes

This project prioritizes:

* Simplicity
* Clarity
* Explainability

over building a complex system, in line with the assignment expectations.

---

## 👨‍💻 Author

Charan sai
