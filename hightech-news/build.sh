#!/bin/bash

# HighTech News - Angular Application Build Guide

echo "================================"
echo "HighTech News - Build & Deploy"
echo "================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "${BLUE}Checking Node.js...${NC}"
if command -v node &> /dev/null; then
    echo -e "${GREEN}✓ Node.js $(node --version)${NC}"
else
    echo -e "${YELLOW}✗ Node.js not found. Please install Node.js${NC}"
    exit 1
fi

# Check npm
echo -e "${BLUE}Checking npm...${NC}"
if command -v npm &> /dev/null; then
    echo -e "${GREEN}✓ npm $(npm --version)${NC}"
else
    echo -e "${YELLOW}✗ npm not found${NC}"
    exit 1
fi

# Install dependencies
echo -e "\n${BLUE}Installing dependencies...${NC}"
npm install

# Build project
echo -e "\n${BLUE}Building Angular project...${NC}"
ng build --configuration production

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Build successful!${NC}"
    echo -e "${GREEN}Output: dist/hightech-news/${NC}"
else
    echo -e "${YELLOW}✗ Build failed${NC}"
    exit 1
fi

# Create .nojekyll for GitHub Pages
if [ ! -f "dist/hightech-news/.nojekyll" ]; then
    touch dist/hightech-news/.nojekyll
    echo -e "${GREEN}✓ Created .nojekyll for GitHub Pages${NC}"
fi

echo ""
echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}Build Complete!${NC}"
echo -e "${GREEN}================================${NC}"
echo ""
echo "Next steps:"
echo "1. Test locally: ng serve"
echo "2. Deploy to GitHub Pages: ngh"
echo "3. Deploy to Firebase: firebase deploy"
echo "4. Deploy to Netlify: npm run build && deploy dist/hightech-news"
echo ""
