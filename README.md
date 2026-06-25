# Yaksh Shah Certifications Portfolio

A simple static certifications portfolio website for **Yaksh Shah**.

This website lists my professional certifications and provides direct links to open each certificate. The certificates are organized by issuer, including **CompTIA** and **Anthropic**.

## Live Website

```text
https://yakshshah16.github.io/certificates-portfolio/
```

## Features

- Simple static HTML and CSS website
- Certifications organized by issuer
- Direct links to open certificate PDF files
- Clean dark theme
- No backend required
- Free hosting with GitHub Pages

## Certification Categories

### CompTIA

- CompTIA Data+ ce

### Anthropic

Software-engineering-focused AI certifications, including:

- Building with the Claude API
- Claude Code 101
- Claude Code in Action
- Model Context Protocol
- AI Agents and Subagents
- Claude with Amazon Bedrock
- Claude with Google Cloud Vertex AI
- Claude Platform and Claude fundamentals
- AI Fluency courses

## Project Structure

```text
certificates-portfolio
├── index.html
├── styles.css
├── README.md
└── certificates
    ├── comptia-data-ce.pdf
    ├── anthropic-building-with-claude-api.pdf
    ├── anthropic-claude-code-101.pdf
    ├── anthropic-claude-code-in-action.pdf
    └── other-certificate-files.pdf
```

## Tech Stack

- HTML
- CSS
- GitHub Pages

## How to Run Locally

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

## How to Add a New Certificate

1. Add the certificate PDF inside the `certificates` folder.
2. Rename the file using lowercase words and hyphens.

Example:

```text
new-certificate-name.pdf
```

3. Add a new list item in `index.html`.

Example:

```html
<li>
  <a
    href="certificates/new-certificate-name.pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    New Certificate Name
  </a>
</li>
```

## Deployment

This website is deployed using GitHub Pages.

To update the live website after making changes:

```bash
git status
git add .
git commit -m "Update certifications portfolio"
git push
```

GitHub Pages will automatically update the website after the push.

## Author

**Yaksh Shah**

Software Engineer focused on Java, Spring Boot, React, Next.js, PostgreSQL, Docker, AWS, AI-powered applications, and full-stack development.
