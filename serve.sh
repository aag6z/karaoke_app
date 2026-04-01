#!/bin/bash
# Start a local web server for the karaoke app
# Then open http://<your-mac-ip>:8000 on your iPhone (same Wi-Fi)

PORT=8000
IP=$(ipconfig getifaddr en0 2>/dev/null || echo "localhost")

echo ""
echo "  🎤 Karaoke server starting!"
echo ""
echo "  On this Mac:   http://localhost:$PORT"
echo "  On iPhone:     http://$IP:$PORT"
echo ""
echo "  (Make sure your iPhone is on the same Wi-Fi network)"
echo "  Press Ctrl+C to stop."
echo ""

cd "$(dirname "$0")"
python3 -m http.server $PORT
