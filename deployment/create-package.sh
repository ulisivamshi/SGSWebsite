#!/bin/bash

# Deployment Package Creator for Hostinger
# Stubborn Gaming Studios Website

echo "=================================="
echo "Creating Deployment Package"
echo "=================================="
echo ""

# Create deployment directory
echo "📦 Creating deployment directory..."
mkdir -p /app/deployment
cd /app

# Package Frontend (excluding node_modules and build)
echo "📦 Packaging frontend..."
cd /app/frontend
tar -czf /app/deployment/frontend.tar.gz \
  --exclude='node_modules' \
  --exclude='build' \
  --exclude='.git' \
  --exclude='*.log' \
  .

# Package Backend (excluding venv and cache)
echo "📦 Packaging backend..."
cd /app/backend
tar -czf /app/deployment/backend.tar.gz \
  --exclude='__pycache__' \
  --exclude='.git' \
  --exclude='venv' \
  --exclude='*.pyc' \
  --exclude='*.log' \
  .

# Create deployment guide
echo "📄 Copying deployment guide..."
cp /app/HOSTINGER_DEPLOYMENT_GUIDE.md /app/deployment/

# Create quick start script
echo "📝 Creating quick start script..."
cat > /app/deployment/quick-start.sh << 'EOF'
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
EOF

chmod +x /app/deployment/quick-start.sh

# Create environment template
echo "📝 Creating environment template..."
cat > /app/deployment/env-template.txt << 'EOF'
===========================================
Environment Variables Template
===========================================

Frontend (.env in frontend/ directory):
-------------------------------------------
REACT_APP_BACKEND_URL=https://stubborngamingstudios.com
WDS_SOCKET_PORT=443
ENABLE_HEALTH_CHECK=false

Backend (.env in backend/ directory):
-------------------------------------------
DB_NAME=stubborn_gaming_prod
CORS_ORIGINS=https://stubborngamingstudios.com,https://www.stubborngamingstudios.com
MONGO_URL=mongodb://localhost:27017/

IMPORTANT NOTES:
- Replace stubborngamingstudios.com with your actual domain
- Keep MONGO_URL as localhost if MongoDB is on same server
- Update CORS_ORIGINS with your actual domain(s)
EOF

# Create checklist
cat > /app/deployment/pre-deployment-checklist.md << 'EOF'
# Pre-Deployment Checklist

## Before Starting

- [ ] Hostinger VPS purchased (minimum 2GB RAM)
- [ ] Domain name configured
- [ ] SSH access credentials ready
- [ ] Downloaded deployment package to local computer

## Files in This Package

- [ ] frontend.tar.gz (React application)
- [ ] backend.tar.gz (FastAPI application)
- [ ] HOSTINGER_DEPLOYMENT_GUIDE.md (Complete guide)
- [ ] quick-start.sh (Quick extraction script)
- [ ] env-template.txt (Environment variables)
- [ ] pre-deployment-checklist.md (This file)

## Required Information

**Record these details:**

1. VPS IP Address: _______________
2. Domain Name: _______________
3. SSH Username: _______________
4. SSH Password/Key: _______________
5. Email for SSL: _______________

## Deployment Steps Overview

1. ✅ VPS Setup & Access
2. ✅ Install Software (Node.js, Python, MongoDB, Nginx)
3. ✅ Upload Files
4. ✅ Configure Frontend
5. ✅ Configure Backend
6. ✅ Setup Nginx
7. ✅ Configure Domain DNS
8. ✅ Install SSL Certificate
9. ✅ Test & Verify
10. ✅ Setup Monitoring

## Estimated Time

- Active Work: 3-4 hours
- DNS Propagation: 1-24 hours
- Total: 1-2 days

## Support Resources

- Hostinger Support: https://www.hostinger.com/support
- Deployment Guide: See HOSTINGER_DEPLOYMENT_GUIDE.md
- Emergency Rollback: Keep Emergent deployment running

## Notes

_______________________________________________
_______________________________________________
_______________________________________________
EOF

# Create file listing
echo "📋 Creating file manifest..."
cat > /app/deployment/MANIFEST.txt << EOF
Deployment Package Contents
Generated: $(date)

Files:
- frontend.tar.gz (Frontend React application)
- backend.tar.gz (Backend FastAPI application)
- HOSTINGER_DEPLOYMENT_GUIDE.md (Complete deployment instructions)
- quick-start.sh (Quick extraction script)
- env-template.txt (Environment variables template)
- pre-deployment-checklist.md (Pre-deployment checklist)
- MANIFEST.txt (This file)

Package Sizes:
$(ls -lh /app/deployment/*.tar.gz 2>/dev/null || echo "Archives not yet created")

Instructions:
1. Download entire deployment/ directory to your local computer
2. Read HOSTINGER_DEPLOYMENT_GUIDE.md completely before starting
3. Follow pre-deployment-checklist.md
4. Keep Emergent deployment as backup during migration

Support:
- If anything goes wrong, your Emergent deployment is still running
- You can always rollback to Emergent
- Hostinger support is available 24/7

Application Details:
- Tech Stack: React + FastAPI + MongoDB
- Frontend Port: 80/443 (via Nginx)
- Backend Port: 8001 (internal)
- Database: MongoDB on localhost:27017
EOF

# List created files
echo ""
echo "=================================="
echo "✅ Deployment Package Created!"
echo "=================================="
echo ""
echo "📁 Location: /app/deployment/"
echo ""
echo "📦 Package Contents:"
ls -lh /app/deployment/
echo ""
echo "📊 Package Sizes:"
du -sh /app/deployment/*.tar.gz 2>/dev/null || echo "  No archives found"
echo ""
echo "🔍 Total Package Size:"
du -sh /app/deployment/
echo ""
echo "=================================="
echo "Next Steps:"
echo "=================================="
echo ""
echo "1. Download the entire /app/deployment/ directory"
echo "2. Read HOSTINGER_DEPLOYMENT_GUIDE.md"
echo "3. Complete pre-deployment-checklist.md"
echo "4. Upload files to your Hostinger VPS"
echo "5. Follow the deployment guide step by step"
echo ""
echo "📥 To download via SCP (from your local machine):"
echo "   scp -r root@current-server:/app/deployment ./stubborn-deployment"
echo ""
echo "⚠️  Important: Keep your Emergent deployment running as backup!"
echo ""
