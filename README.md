# Marginalia — A Journal of Ideas

A clean, responsive blog platform built with **Next.js** and **Tailwind CSS**. Features long-form essay posts, category filtering, pagination, dynamic routing, and a reading progress bar.

🌐 **Live Site:** [https://marginalia-blog.netlify.app](https://marginalia-blog.netlify.app)

---

## Features

- **Blog post list page** with a featured hero card and responsive grid
- **Single post page** with reading progress bar and "Continue Reading" section
- **Dynamic routing** via Next.js `[slug].js` pages
- **Category filtering** with horizontally scrollable pills on mobile
- **Pagination** — 4 posts per page
- **Responsive layout** — mobile, tablet, and desktop
- **Static content** — all posts live in `data/posts.js` (no database needed)
- **Custom Markdown renderer** — supports headings, bold, italic, blockquotes, and lists

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Next.js](https://nextjs.org) | React framework + file-based routing |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first styling |
| [Netlify](https://netlify.com) | Hosting + automatic deploys |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/marginalia-blog.git

# Enter the project folder
cd marginalia-blog

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.