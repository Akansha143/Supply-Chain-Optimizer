#!/bin/bash

# Supply Chain Optimizer Setup Script
echo "🚛 Setting up Advanced Supply Chain Optimizer..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

# Create project directory
PROJECT_NAME="supply-chain-optimizer"
echo "📁 Creating project directory: $PROJECT_NAME"

if [ -d "$PROJECT_NAME" ]; then
    echo "⚠️  Directory $PROJECT_NAME already exists. Remove it first or choose a different name."
    exit 1
fi

# Create Vite project
echo "⚡ Creating Vite React project..."
npm create vite@latest $PROJECT_NAME -- --template react
cd $PROJECT_NAME

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Install Tailwind CSS v4 and other dependencies
echo "🎨 Installing Tailwind CSS v4 and additional packages..."
npm install tailwindcss@4.0.0-alpha.30 @tailwindcss/vite@4.0.0-alpha.30 lucide-react@0.263.1

# Create directories
echo "📂 Creating project structure..."
mkdir -p src/components
mkdir -p src/utils

# Success message
echo ""
echo "✅ Project setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Copy the provided code files to their respective locations:"
echo "   - Copy App.jsx to src/App.jsx"
echo "   - Copy component files to src/components/"
echo "   - Copy mipSolver.js to src/utils/"
echo "   - Copy index.css to src/index.css"
echo "   - Copy vite.config.js to root directory"
echo ""
echo "2. Start the development server:"
echo "   cd $PROJECT_NAME"
echo "   npm run dev"
echo ""
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "🎉 Happy optimizing!"