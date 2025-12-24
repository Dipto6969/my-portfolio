# 🎨 Modern Portfolio Website

A beautiful, fully responsive, and feature-rich portfolio website built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS**, and **Prismic CMS**. Perfect for showcasing your projects, skills, experience, and education.

## ✨ Features

- 🎯 **LinkedIn-style Experience Section** - Display your professional journey with job titles, employment types, locations, and skills
- 🎓 **Education Timeline** - Showcase your academic credentials with institution logos, degrees, and grades
- 💼 **Project Showcase** - Beautiful project cards with live demo links, GitHub repos, and technology stacks
- 🛠️ **Skills Visualizer** - Categorized skills with icons (Frontend, Backend, Database, Tools & Platforms)
- 👥 **Social Media Links** - GitHub, LinkedIn, Facebook, Twitter with hover tooltips
- ✉️ **Contact Form** - Functional contact form with email integration via Resend API
- 📱 **Fully Responsive** - Mobile-first design that works perfectly on all devices
- 🎬 **Smooth Animations** - GSAP animations with ScrollTrigger for engaging interactions
- 🌐 **Headless CMS** - Content management via Prismic (no database needed)
- 🚀 **Easy Deployment** - Deploy to Vercel with one click

## 🛠️ Tech Stack

### Frontend
- **Next.js 16.1.0** - React framework with app router
- **React 19.2.3** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS framework
- **GSAP 3.14.2** - Advanced animations
- **Three.js** - 3D graphics for background effects

### Backend & CMS
- **Prismic** - Headless CMS for content management
- **Resend** - Email service for contact form

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager
- **Git** installed
- **Prismic** account (free tier available)
- **Resend** account (free tier available)
- **GitHub** account

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_GITHUB_USERNAME=your_github_username
RESEND_API_KEY=your_resend_api_key
```

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## ⚙️ Configuration

### Setup Prismic CMS

1. Create account at [prismic.io](https://prismic.io)
2. Create custom types: Homepage, Experience, Education, Skills, Projects
3. Update `prismicio.ts` with your repository name
4. Run: `npx @slicemachine/adapter-next slicemachine-add-types`

### Setup Resend Email

1. Get API key from [resend.com](https://resend.com)
2. Add to `.env.local`: `RESEND_API_KEY=your_key`
3. Update email in `app/api/contact/route.ts`

## 🎨 Customization

- **Personal Info**: Edit `app/HomeClient.tsx`
- **Projects**: Add in Prismic Dashboard
- **Skills**: Create Skill documents in Prismic
- **Colors**: Modify `tailwind.config.ts`
- **Social Links**: Update in Prismic Homepage

## 🚀 Deployment

### Deploy to Vercel

**Using GitHub (Recommended):**
1. Push to GitHub
2. Connect repo to Vercel at [vercel.com](https://vercel.com)
3. Auto-deploys on every push to `main`

**Using Vercel CLI:**
```bash
npm i -g vercel
vercel
```

Add environment variables in Vercel dashboard.

## 🔄 GitHub Setup & Git Workflow

### Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create repository named `portfolio`
3. Choose "Public" (so others can use as template)
4. Click "Create repository"

### Push Your Code to GitHub

```bash
# Initialize and commit
git init
git add .
git commit -m "initial commit: portfolio setup"

# Connect to GitHub and push
git remote add origin https://github.com/yourusername/portfolio.git
git branch -M main
git push -u origin main
```

### Feature Development Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "feature: add new section"

# Push and create pull request
git push origin feature/new-feature

# After review, merge to main
git checkout main
git merge feature/new-feature
git push origin main  # Triggers auto-deploy

# Clean up
git branch -d feature/new-feature
```

### Useful Git Commands

```bash
git status                    # Check status
git log --oneline            # View commit history
git checkout -- filename     # Undo changes
git branch -d branch-name    # Delete branch
git pull origin main         # Get latest changes
git branch -a                # See all branches
```

## 📚 Using as a Template

1. Fork or clone this repository
2. Update personal information
3. Add your projects in Prismic
4. Customize colors and styling
5. Deploy your version to Vercel
6. Use your custom domain

## 📖 Project Structure

```
portfolio/
├── app/api/          # API routes (contact form, Prismic preview)
├── components/       # React components (Hero, Projects, Skills, etc.)
├── customtypes/      # Prismic content types
├── lib/              # Utilities (Prismic client)
├── public/           # Static assets
├── .env.local        # Environment variables
├── tailwind.config.ts # Tailwind configuration
└── README.md
```

## 🐛 Troubleshooting

**Port 3000 in use:**
```bash
npm run dev -- -p 3001
```

**Prismic types not generating:**
```bash
npx @slicemachine/adapter-next slicemachine-add-types
```

**Contact form not working:**
- Check `RESEND_API_KEY` in `.env.local`
- Verify email in `app/api/contact/route.ts`
- Restart dev server

## 📄 License

MIT License - feel free to use this project!

## 🤝 Contributing

Contributions welcome! Feel free to submit pull requests or open issues.

---

**Built with ❤️ using Next.js & Prismic**

[Live Demo](https://portfolio-demo.vercel.app) | [GitHub](https://github.com/yourusername/portfolio)
