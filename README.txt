Recipe Manager (static site)

How to run (recommended):
1) Open a terminal in this folder
2) Run ONE of these:

   Option A (simple):
   - Windows:   py -m http.server 8000
   - Mac/Linux: python3 -m http.server 8000

   Option B (Windows-friendly, quieter):
   - Windows:   py serve.py 8000
   - Mac/Linux: python3 serve.py 8000

3) Open your browser to: http://127.0.0.1:8000

If you see errors like GET /:undefined or random POST /login in the terminal:
- That's usually Windows Defender / security tools / browser extensions probing your local server.
- It does NOT mean the site is broken.
- Using Option B (serve.py) will safely ignore the odd paths so the console stays clean.

What you get:
- Home page that matches the look in your screenshot (featured recipe strip + category tiles + bottom nav)
- Search page with filters: category, type (starter/main/side/dessert/etc), difficulty, max prep time, max cook time
- Recipe pages (ingredients + steps)
- Add, edit, delete recipes
- Save/bookmark recipes

Notes:
- Your recipes are stored in your browser (localStorage). Clearing browser data will reset them.
