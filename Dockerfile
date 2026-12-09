# Official Playwright image: Node.js + all browsers + system dependencies preinstalled.
# Keep the tag in sync with the @playwright/test version in package.json.
FROM mcr.microsoft.com/playwright:v1.65.2-noble

WORKDIR /app

# Install dependencies first (cached layer)
COPY package.json package-lock.json ./
RUN npm ci

# Copy the tests and config
COPY . .

ENV CI=true

# Run the tests; results go to /app/allure-results (mount it as a volume to keep them)
CMD ["npx", "playwright", "test"]
