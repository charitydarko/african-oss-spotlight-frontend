# African OSS Spotlight

A modern, community-driven platform showcasing African open-source creators and the innovative projects they build.

![African OSS Spotlight](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwind-css)

## 🌍 Mission

Increase visibility, discoverability, and recognition of African open-source work globally. We celebrate the brilliant minds building innovative projects across the continent.

## ✨ Features

- **Discover Creators**: Browse African open-source developers by region and technology
- **Explore Projects**: View innovative projects with GitHub stats and tech stacks
- **Nominate Creators**: Help grow the community by nominating amazing developers
- **African-Inspired Design**: Vibrant color palette inspired by African flags
- **Fully Responsive**: Beautiful experience on mobile, tablet, and desktop

## 🎨 Design System

Our design is inspired by the colors of African flags:
- **Primary Green** (#00843D): Nigeria, Kenya, South Africa
- **Vibrant Yellow** (#FCDC00): Ghana, Uganda  
- **Bold Red** (#CE1126): Kenya, Morocco
- **Deep Black**: Pan-African color

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/charity-darko/african_oss_spotlight.git

# Navigate to the project directory
cd african_oss_spotlight

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                    # Next.js 14 App Router pages
│   ├── page.tsx           # Homepage
│   ├── creators/          # Creator directory and profiles
│   └── nominate/          # Nomination form
├── components/
│   ├── ui/                # Reusable UI components
│   ├── layout/            # Header and Footer
│   └── home/              # Homepage sections
├── lib/
│   ├── mock-data.ts       # Sample data
│   └── utils.ts           # Utility functions
└── types/
    └── index.ts           # TypeScript types
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Fonts**: Inter, Space Grotesk

## 🎯 Pages

### Homepage
- Hero section with mission statement
- Featured creators and projects
- How it works guide
- Community call-to-action

### Creator Directory (`/creators`)
- Search by name, handle, or bio
- Filter by region and tech stack
- Responsive grid layout

### Creator Profile (`/creators/[handle]`)
- Profile information and bio
- Social links (GitHub, Twitter, LinkedIn, Website)
- Featured project highlight
- Complete projects list

### Nominate (`/nominate`)
- Simple nomination form
- Clear review process explanation
- Success confirmation

## 🎨 Components

### Custom Components
- `CreatorCard`: Displays creator information with avatar and tech stack
- `ProjectCard`: Shows project details with GitHub stats

### shadcn/ui Components
- Button, Card, Input, Select
- Badge, Avatar, Dialog, Tabs
- Label, Separator

## 📊 Mock Data

The project includes realistic mock data:
- 8 African creators from Nigeria, Egypt, and other countries
- 9 open-source projects with real GitHub stats
- 15 African countries across all regions

## 🌐 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/charity-darko/african_oss_spotlight)

## 🤝 Contributing

We welcome contributions from the community! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

For more details, see our [Contributing Guidelines](CONTRIBUTING.md).

### Development Guidelines

- Follow the existing code style
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- All the amazing African open-source creators
- The Next.js and React communities
- shadcn for the beautiful UI components
- Everyone contributing to open source in Africa

## 📧 Contact

- Website: [africaoss.dev](https://africaoss.dev)
- Twitter: [@AfricanOSS](https://twitter.com/AfricanOSS)
- GitHub: [@charity-darko/african_oss_spotlight](https://github.com/charity-darko/african_oss_spotlight)

---

**Built with ❤️ by the African open-source community**
