# Ollama Llama 3.2 Frontend

A lightweight UI frontend for Llama 3.2. Type a prompt, and the response from a locally running Llama 3.2 model appears below the textbox.

## Requirements

- A Mac, Windows, or Linux computer
- [Ollama](https://ollama.com) installed
- [Python 3](https://www.python.org/downloads/) (used to serve the page locally)
- A browser such as Chrome or Firefox

## Setup

1. **Install Ollama** from [ollama.com](https://ollama.com) and open it. Make sure it's running (on a Mac, look for the llama icon in the menu bar).

2. **Download the model** (one-time, about 2 GB):
   ```
   ollama pull llama3.2
   ```

3. **Clone this repository:**
   ```
   git clone https://github.com/YOUR-USERNAME/ollama-llama3.2-frontend.git
   cd ollama-llama3.2-frontend
   ```

4. **Start a local server** from the project folder:
   ```
   python3 -m http.server 8000
   ```

5. **Open the app** in your browser at [http://localhost:8000](http://localhost:8000).

Enter a prompt and click Submit.

## Troubleshooting

- **CORS error or `origin 'null'`:** The page must be opened at `http://localhost:8000`. Don't double-click `index.html`, because `file://` pages are blocked by Ollama.
- **"Failed to fetch":** Ollama isn't running. Open the Ollama app and try again.
- **404 or "model not found":** Run `ollama list` and make sure `llama3.2` appears. If it has a different name, update the model name in `script.js`.
- **Still blocked by CORS:** Set `OLLAMA_ORIGINS` to allow your address, then restart Ollama. On a Mac: `launchctl setenv OLLAMA_ORIGINS "*"`.