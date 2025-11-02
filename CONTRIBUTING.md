# GrowApply - Contributing Guide

## 🤝 How to Contribute

Thank you for your interest in contributing to GrowApply! This document provides guidelines for contributing to the project.

## Development Setup

Please see [SETUP.md](./SETUP.md) for detailed setup instructions.

## Project Structure

```
growapply/
├── mobile/          # React Native mobile app (Expo)
├── extension/       # Chrome extension (TypeScript)
├── api/            # Vercel edge functions (Node.js)
├── plan.md         # Project roadmap and specifications
└── SETUP.md        # Setup instructions
```

## Coding Standards

- Use TypeScript where possible
- Follow existing code style
- Add comments for complex logic
- Keep functions small and focused
- Write meaningful commit messages

## Commit Message Format

```
type(scope): brief description

Examples:
feat(mobile): add forest animation component
fix(extension): resolve LinkedIn detection bug
docs: update setup instructions
```

## Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'feat: add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## Testing

Before submitting a PR, please test:
- Mobile app builds and runs without errors
- Extension loads in Chrome without errors
- API endpoints return expected responses

## Need Help?

- Open an issue for bugs or feature requests
- Check existing issues before creating new ones
- Be respectful and constructive in discussions

---

Thank you for contributing! 🌱
