# DEVENDRA Stockstrology – Starter

मराठीत स्टेप-बाय-स्टेप:

## 1) Node.js इन्स्टॉल करा
- Windows/Mac: Node.js LTS व्हर्जन इन्स्टॉल करा.
- इन्स्टॉल नंतर `node -v` आणि `npm -v` तपासा.

## 2) हा प्रोजेक्ट उघडा
- ZIP अनझिप करा.
- VS Code मध्ये फोल्डर उघडा.

## 3) पॅकेजेस इन्स्टॉल करा
```bash
npm install
```

## 4) लोकल सर्व्हर रन करा
```bash
npm run dev
```
- ब्राउझरमध्ये दिसेल: http://localhost:5173

## 5) रोज डेटाचा अपडेट
- `src/Dashboard.jsx` उघडा.
- `dailyData` ऑब्जेक्टमध्ये आजची तारीख `2025-08-20` सारखी key वापरून नवीन एंट्री घाला.
- Nifty/BankNifty bias, choghadiya blocks, reversal वेळा, आणि sectors अपडेट करा.
- सेव्ह करा → ब्राउझर refresh.

## 6) Vercel वर डिप्लॉय (पर्यायी)
- GitHub वर हा फोल्डर push करा.
- Vercel वर "New Project" → GitHub repo निवडा.
- Build Command: `vite build`, Output: `dist`
- Deploy → तुम्हाला लिंक मिळेल.

## नोंद
- वेळा IST (Asia/Kolkata) प्रमाणे दिसतील.
- हे वैयक्तिक मार्गदर्शन आहे; रिअल ट्रेड घेण्याआधी स्वतःची पुष्टी आणि जोखीम व्यवस्थापन करा.
