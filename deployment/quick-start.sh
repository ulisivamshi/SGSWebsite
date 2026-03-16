#!/bin/bash
# Quick Start Deployment Script for Hostinger VPS

echo "Stubborn Gaming Studios - Deployment Script"
echo "==========================================="
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo "❌ Please run as root or with sudo"
    exit 1
fi

echo "📍 Current directory: $(pwd)"
echo ""

# Extract files
echo "📦 Extracting files..."
if [ ! -f "frontend.tar.gz" ] || [ ! -f "backend.tar.gz" ]; then
    echo "❌ Error: frontend.tar.gz or backend.tar.gz not found"
    echo "Please ensure you're in the deployment directory"
    exit 1
fi

mkdir -p frontend backend
tar -xzf frontend.tar.gz -C frontend/
tar -xzf backend.tar.gz -C backend/

echo "✅ Files extracted successfully"
echo ""
echo "Next steps:"
echo "1. Move to /var/www/stubborngaming/"
echo "2. Follow the HOSTINGER_DEPLOYMENT_GUIDE.md"
echo ""
echo "Quick commands:"
echo "  sudo mkdir -p /var/www/stubborngaming"
echo "  sudo mv frontend backend /var/www/stubborngaming/"
echo "  cd /var/www/stubborngaming"
echo ""
