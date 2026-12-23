# माँ ताप्ती पदयात्रा 2027 — डिजिटल निमंत्रण

## Turant chalana
`invitation.html` par double-click (bina install ke).

## Online link banana
app.netlify.com/drop par `dist` folder drag karein, phir milne wala link WhatsApp par bhejein.

## Badlav
Text, date, number, photo, audio, timer: `src/data/invitationConfig.js`

    npm install
    npm run dev            # local preview
    npm run build          # dist/ (hosting ke liye)
    npm run build:single   # dist-single/index.html (ek file)
    python3 tools/prepare_assets.py   # nayi image daalne ke baad (Pillow, numpy, opencv chahiye)

Link milne ke baad `index.html` mein og:url aur og:image (poora https link) bharein, phir dobara build karein.
