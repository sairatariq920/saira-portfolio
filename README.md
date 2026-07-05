# Saira Portfolio

## Run locally

1. Open a terminal in this folder:
   - `c:\New folder\saira-port (1)\saira-portfolio`
2. Start a local server:
   - If Python is installed:
     - `py -m http.server 8000 --bind 0.0.0.0` or `python -m http.server 8000 --bind 0.0.0.0`
3. Open your browser on this device:
   - `http://localhost:8000`
   - or `http://127.0.0.1:8000`

## Share on your local network

1. Find your local IP address on Windows:
   - Open Command Prompt and run `ipconfig`
   - Look for the `IPv4 Address` under your active network adapter.
2. Give others this address:
   - `http://<your-local-ip>:8000`
   - Example: `http://192.168.1.22:8000`
3. Make sure the computer running the server and the other devices are on the same Wi-Fi or LAN.

> If other devices still can't connect, try using `http://127.0.0.1:8000` on your own device and check Windows firewall settings.

## Public sharing

If you want to make the portfolio available to anyone on the internet, use a hosting service like:

- GitHub Pages
- Netlify
- Vercel

These are good options for static sites built with `index.html`, `style.css`, and `script.js`.
