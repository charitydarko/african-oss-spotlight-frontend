# Contributing to African OSS Spotlight

First off, thank you for considering contributing to African OSS Spotlight! 🎉 It's people like you that make this platform a great tool for celebrating African open-source creators.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Code Standards](#code-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Community](#community)

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples** to demonstrate the steps
- **Describe the behavior you observed** and what you expected
- **Include screenshots** if relevant
- **Note your environment** (OS, browser, Node version)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description** of the suggested enhancement
- **Explain why this enhancement would be useful**
- **List any alternatives** you've considered

### Your First Code Contribution

Unsure where to begin? Look for issues labeled:
- `good first issue` - Simple issues perfect for beginners
- `help wanted` - Issues where we need community help

### Pull Requests

We actively welcome your pull requests! Here's how to contribute code:

1. Fork the repo and create your branch from `main`
2. Make your changes
3. Test your changes thoroughly
4. Update documentation if needed
5. Submit a pull request

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git

### Setup Development Environment

```bash
# Fork the repository on GitHub, then clone your fork
git clone https://github.com/YOUR_USERNAME/african_oss_spotlight.git
cd african_oss_spotlight

# Add upstream remote
git remote add upstream https://github.com/charity-darko/african_oss_spotlight.git

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your changes.

### Project Structure

```
src/
├── app/                    # Next.js 14 App Router pages
│   ├── page.tsx           # Homepage
│   ├── creators/          # Creator directory and profiles
│   └── nominate/          # Nomination form
├── components/
│   ├── ui/                # Reusable UI components (shadcn/ui)
│   ├── layout/            # Header and Footer
│   ├── home/              # Homepage sections
│   └── icons/             # Custom icon components
├── lib/
│   ├── mock-data.ts       # Sample data
│   └── utils.ts           # Utility functions
└── types/
    └── index.ts           # TypeScript types
```

## Development Process

### Branch Naming

Use descriptive branch names:
- `feature/add-search-functionality`
- `fix/header-mobile-menu`
- `docs/update-readme`
- `refactor/creator-card-component`

### Making Changes

1. **Create a new branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following our code standards

3. **Test locally**:
   ```bash
   npm run dev          # Test in development
   npm run build        # Ensure production build works
   npm run lint         # Check for linting errors
   npm run format       # Format the code (uses Prettier)
   npm run type-check   # Check for TypeScript errors
   ```

4. **Commit your changes** following our commit guidelines

5. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request** on GitHub

## Code Standards

### TypeScript

- Use TypeScript for all new code
- Define proper types, avoid `any`
- Use interfaces for object shapes
- Export types from `src/types/index.ts`

### React/Next.js

- Use functional components with hooks
- Follow React best practices
- Use Next.js App Router conventions
- Implement proper error boundaries
- Use `'use client'` directive only when necessary

### Styling

- Use Tailwind CSS for styling
- Follow the existing design system
- Use CSS variables for colors
- Maintain responsive design (mobile-first)
- Use shadcn/ui components when possible

### File Organization

- One component per file
- Use index files for clean imports
- Keep components small and focused
- Separate business logic from UI

### Code Quality

- Write self-documenting code
- Add comments for complex logic
- Keep functions small and focused
- Avoid code duplication
- Use meaningful variable names

## Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```bash
feat(creators): add filtering by country
fix(header): resolve mobile menu overflow issue
docs(readme): update installation instructions
style(ui): format button component
refactor(api): simplify data fetching logic
```

### Best Practices

- Use present tense ("add feature" not "added feature")
- Use imperative mood ("move cursor to..." not "moves cursor to...")
- Keep the first line under 72 characters
- Reference issues and PRs in the footer

## Pull Request Process

### Before Submitting

- [ ] Code follows the project's style guidelines
- [ ] Self-review of your code completed
- [ ] Comments added for complex code
- [ ] Documentation updated (if needed)
- [ ] No new warnings or errors
- [ ] Build succeeds (`npm run build`)
- [ ] Linting passes (`npm run lint`)

### PR Description

Include:
1. **What** - What changes did you make?
2. **Why** - Why did you make these changes?
3. **How** - How did you implement the changes?
4. **Testing** - How did you test the changes?
5. **Screenshots** - For UI changes

### Review Process

1. At least one maintainer will review your PR
2. Address any requested changes
3. Once approved, a maintainer will merge your PR
4. Your contribution will be acknowledged in release notes

### After Your PR is Merged

- Delete your branch
- Pull the latest changes from upstream
- Celebrate! 🎉

## Community

### Getting Help

- **GitHub Discussions**: Ask questions and discuss ideas
- **Issues**: Report bugs and request features
- **Discord/Slack**: Join our community (link coming soon)

### Recognition

We value all contributions! Contributors will be:
- Listed in our README
- Mentioned in release notes
- Recognized in our community

### Stay Updated

- Watch the repository for updates
- Follow [@AfricanOSS](https://twitter.com/AfricanOSS) on Twitter
- Join our mailing list (coming soon)

## Questions?

Don't hesitate to ask! We're here to help:
- Open a [GitHub Discussion](https://github.com/charity-darko/african_oss_spotlight/discussions)
- Create an issue with the `question` label
- Reach out to maintainers

---

**Thank you for contributing to African OSS Spotlight!** 🌍

Together, we're building a platform that celebrates and amplifies African open-source talent.
