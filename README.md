# VibeTrace Test App

This is a deliberately vulnerable demo application for testing [VibeTrace](https://vibetrace.app) security scanning.

## ⚠️ WARNING

This app contains intentional security vulnerabilities for demo purposes. **Do not deploy to production.**

## Vulnerabilities included

- Hardcoded API keys and passwords
- SQL injection via string interpolation
- `eval()` with unsanitized user input
- Insecure random number generation for tokens
- XSS via raw HTML concatenation
- Missing auth checks on admin routes
- Command injection via unsanitized shell input
- Outdated dependencies with known CVEs

## Purpose

Run this through VibeTrace at [vibetrace.app](https://vibetrace.app) to see a real security findings report.
