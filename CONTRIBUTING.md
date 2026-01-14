# Contributing to Leoaxis Student Platform

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive feedback
- Respect differing viewpoints and experiences

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment (OS, browser, Node version)

### Suggesting Features

1. Check if the feature has been suggested in Issues
2. Create a new issue with:
   - Clear description of the feature
   - Use cases and benefits
   - Possible implementation approach

### Pull Requests

1. Fork the repository
2. Create a new branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your changes following our coding standards
4. Test your changes thoroughly
5. Commit with clear, descriptive messages
6. Push to your fork
7. Open a Pull Request with:
   - Description of changes
   - Related issue numbers
   - Screenshots for UI changes

## Development Setup

1. Clone your fork:
   ```bash
   git clone https://github.com/your-username/leoaxis-student-platform.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables (see README.md)

4. Start development server:
   ```bash
   npm run dev
   ```

## Coding Standards

### TypeScript

- Use TypeScript for all new files
- Define proper types and interfaces
- Avoid `any` type when possible
- Use meaningful variable and function names

### React

- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use proper prop types

### Styling

- Use Tailwind CSS utility classes
- Follow the existing design system
- Ensure responsive design (mobile-first)
- Use shadcn/ui components when available

### File Organization

- Place components in `src/components/`
- Place pages in `src/pages/`
- Place utilities in `src/lib/`
- Keep files focused on a single responsibility

## Commit Messages

Follow conventional commits format:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Example:
```
feat: add resource filtering by topic
fix: resolve authentication redirect issue
docs: update installation instructions
```

## Testing

- Test your changes manually
- Ensure no console errors
- Test on different screen sizes
- Verify authentication flows work correctly

## Questions?

Feel free to ask questions by:
- Opening an issue
- Reaching out to maintainers
- Joining our community discussions

Thank you for contributing! 🎉
