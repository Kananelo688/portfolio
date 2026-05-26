# Kananelo Chabeli — Portfolio

A modern, neon-dark engineer portfolio built with **React + Vite + Framer Motion**.  
Hosted on **Vercel**. Multi-page with React Router.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
portfolio/
├── public/
│   └── site-files/        ← Put your CV PDF + transcripts here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ParticleCanvas.jsx
│   │   └── useTypewriter.js
│   ├── data/
│   │   └── portfolioData.js   ← ✅ EDIT THIS TO UPDATE CONTENT
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   └── Blog.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── vercel.json            ← Handles SPA routing on Vercel
├── vite.config.js
└── package.json
```

---

## ✏️ Updating Content

**All your personal content lives in one file:**

```
src/data/portfolioData.js
```

Edit the following exported objects:
- `personal`    → name, bio, email, phone, social links, CV path
- `stats`       → hero stat numbers
- `visions`     → 3 vision cards on Home
- `missions`    → mission bullets
- `experiences` → work/research history (add new entries freely)
- `education`   → degrees (add certifications here too)
- `skills`      → language levels, tools list, soft skills
- `projects`    → project cards (add new entries freely)

---

## 📂 Adding Your Files

Place the following in `public/site-files/`:
- `Kananelo_Chabeli_CV.pdf`
- `Academic_Transcript_UCT.pdf`
- `NUL_Trancsript.pdf`
- `DSP_Project.pdf`
- `EEE4022S_Research.pdf`
- `EEE4120F_Project.pdf`

---

## 🌐 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The `vercel.json` file already configures SPA routing — all routes redirect to `index.html`.

---

## 📝 Adding the Blog Later

When you're ready to add blog posts:

1. Create `src/data/blogData.js` with your posts array
2. Update `src/pages/Blog.jsx` to render the posts
3. (Optional) Add dynamic routes `/blog/:slug` in `App.jsx`

---

## 🎨 Theme Customisation

All design tokens (colors, fonts, glow effects) are in:
```
src/index.css  — :root { ... }
```

To change the neon accent color, update `--cyan` and `--cyan-glow`.
