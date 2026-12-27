# FocusTube — Distraction-Free YouTube Search & Player

FocusTube ek clean, bina-distraction wala YouTube web application hai jismein:
- **Exact Keyword Search Bar**: Jo bhi topic search karein (jaise `exponential moving average`), sirf usi se strongly matched videos aate hain — faltu/off-topic videos filter ho jaate hain.
- **Related Categories Toggle Button**: Default OFF rehta hai (sirf exact videos). Click karne par usi topic se jude related categories (`RSI & MACD`, `Candlesticks & Price Action`, `Support & Resistance`, `Risk Management`, `Stock Fundamentals`, etc.) ke chips aur sections khul jaate hain.
- **Long Video vs Short Video Filter**: Ek click mein `All`, `Long Video`, ya `Shorts (≤ 60s)` choose karein.
- **Strict Focus Lock & Blocked Keywords**: Apne hisaab se faltu keywords block karein (`prank, meme, vlog, roast, song, comedy...`) aur strictness threshold adjust karein.
- **Focus Theater Player + Study Notes**: `youtube-nocookie.com` embed (`rel=0`), zero comments, zero sidebar rabbit hole, aur per-video local notes scratchpad.
- **Auto-Fullscreen & Landscape Rotate**: Mobile par Long video chalate hi fullscreen landscape (`screen.orientation.lock("landscape")`) aur Shorts portrait mein khulta hai — Settings se ON/OFF bhi kar sakte hain.
- **Audio Focus Mode + Lock-Screen MediaSession**: OLED pure-black battery-saver curtain. *(Note: YouTube embed screen off hone par browser/YouTube policy ki wajah se band ho jaata hai; local audio/video files Offline Vault mein true screen-off audio support karti hain!)*
- **Offline Vault & Official Download Options**: YouTube videos ke liye official YouTube App Download shortcut, bookmarks/notes offline cache, aur aapki apni `.mp4` / `.mp3` files ke liye local **IndexedDB Offline Vault** (true offline playback + true screen-off audio + export/download).
- **Direct URL Play**: Search bar mein koi bhi YouTube watch ya Shorts link paste karke turant bina distraction ke dekhein.
- **Installable Mobile PWA + EN / Hinglish Toggle + Dark / Light Mode**.

## Kaise Chalayein (How to Run)
1. [index.html](file:///home/antigravity/focustube/index.html) ko apne browser (Chrome / Edge / Firefox) mein open karein. Koi installation ya build step nahi chahiye!
2. **Instant Mode**: Bina kisi setup ke `Exponential Moving Average`, `RSI & MACD`, `Candlestick & Price Action`, `Support & Resistance`, `Risk Management`, aur `Python` ke real verified YouTube videos aur Shorts turant chalte hain.
3. **Unlimited Live YouTube Search (Free YouTube Data API v3)**:
   - App mein top-right **API Setup** button dabayein.
   - `console.cloud.google.com` se free **YouTube Data API v3** key banayein (10,000 free units/day).
   - Key paste karke Save karein — sirf aapke browser ke `localStorage` mein save hoti hai.
   - Uske baad duniya ka koi bhi keyword search karein with **exact duration Short vs Long classification** aur strict relevance filtering!
