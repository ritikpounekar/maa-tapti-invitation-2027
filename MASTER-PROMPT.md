# MASTER PROMPT — माँ ताप्ती Digital Invitation

Attached ZIP (maa-tapti-final) mein meri existing website hai (React + Vite + Tailwind + Framer Motion). Ise ENHANCE karo, scratch se mat banao. Mujhse sawal mat poochho; kaam poora karke do.

## Sabse zaroori niyam
- `reference/mockup-4-screens.jpg` jaisa hi design banao (same to same look). Phone frame website mein nahi chahiye.
- Mockup/asset sheet ke andar ka Hindi text galat ho sakta hai: use copy mat karo. Saara text `src/data/invitationConfig.js` se real HTML mein aaye.
- Koi nayi image khud generate ya SVG se draw mat karo jahan `src/assets/new/` mein asli asset hai. Kuch kam ho to mujhe ChatGPT ka prompt do.
- Maa Tapti Ji: sirf `maa-tapti-cutout.png` use karo. Chehra, abhushan, vastra bilkul mat badlo, crop bhi mat karo.
- Existing text, dates, numbers, links, audio aur functions waise hi rahein.

## Assets (src/assets/new/)
- arch.webp: Page 1 aur 2 ka mandir mehraab aur stambh
- door-left.webp: left darwaza; right darwaza isi ko mirror karke
- garland.webp, bell.webp: dono taraf symmetrical, halka sway
- scroll.webp: Page 3 ka parchment (text scroll ke andar, kate nahi; lambe text par beech ka hissa stretch ho, rolls nahi)
- lotus-petals.webp: kamal aur pankhudiyan alag-alag crop karke (corners aur falling petals)
- mandala.webp: halka watermark
- multai-ghat.png: Page 4 ka upar ka banner
- Audio: `src/assets/song.mp3` (pehle se hai, wahi rahe)
- `extra-photos/`: optional, Page 4 gallery mein jahan achhi lagein
- Puri images ko web ke liye compress karo.

## Fonts
Heading: Rozha One. Baaki: Noto Serif Devanagari. Metallic gold gradient, soft shadow, matra kabhi na kate.

## Pages
1. Temple gate: band darwaze, "माँ ताप्ती", "सम्पूर्ण परिक्रमा पदयात्रा 2027", "उद्गम से समुद्र संगम तक", glowing button "निमंत्रण खोलें". Click par dono darwaze bahar ki taraf khulein, golden light, music shuru. 6.5 second tak tap na ho to khud khulein.
2. Darshan: "॥ जय माँ ताप्ती ॥", mehraab mein cutout, peeche golden rays, neeche glow aur jal, "माँ ताप्ती", "सम्पूर्ण परिक्रमा पदयात्रा", badges "सातवाँ वर्ष" | "निःशुल्क पदयात्रा", animated "नीचे स्क्रॉल करें".
3. Maroon background, scroll par sandesh aur cream cards: प्रारंभ 02 जनवरी 2027, समापन 04 मार्च 2027, अवधि 62 दिवसीय पदयात्रा, दूरी लगभग 1800 किमी, राज्य 3, पड़ाव 128, मार्ग "मुलताई से सूरत तक".
4. Multai se Surat journey, asli yatra photos, poster, contact, Call aur WhatsApp buttons, "निमंत्रण पुनः देखें".

## Badlav
- Contact naam: **संजय (राजू) पाटणकर** (राज nahi). Numbers: 9425440540, 7999842933.
- Call/WhatsApp ke theek neeche gold-green button "अन्य श्रद्धालुओं को WhatsApp पर भेजें": `https://wa.me/?text=` + bhakti bhara Hindi nimantran + website link.
- Sabse aakhir mein credit: "Digital Invitation by:" / "For Invitation Card, Website & More" / "Contact: 9109723694" (tel:+919109723694 aur WhatsApp link).

## Website link aur WhatsApp preview
- `invitationConfig.js` mein `siteUrl: ''` rakho, comment: "// YAHAN APNI WEBSITE KA LINK DALEIN". Khaali ho to share button current page URL le.
- `index.html` mein og:title, og:description, og:image, og:url, og:type="website". og:url aur og:image ke paas comment: "<!-- YAHAN APNA LINK DALEIN -->" (og:image poora https link hona chahiye).
- `public/og-preview.jpg` (1200x630): asli cutout + title se banao.

## Quality
Mobile-first (360px se), horizontal scroll zero, smooth animation, prefers-reduced-motion, audio duplicate na ho, mute button upar right, autoplay block handle ho.

## Dena kya hai
Build karke `dist/` folder (hosting ke liye) aur ek single `invitation.html`. Pehle 360px aur 430px par chaaron page ke screenshot khud check karo aur mockup se milao.
