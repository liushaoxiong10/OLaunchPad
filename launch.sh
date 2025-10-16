#!/bin/bash

# Launchpad Pro Launch Script
# This script starts the development server and Electron app

echo "🚀 Starting Launchpad Pro..."
echo "Press F4 to toggle the Launchpad once it's running"
echo "Press Ctrl+C to stop the development server"
echo ""

# Change to the project directory
cd "$(dirname "$0")"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start the development server
npm run dev