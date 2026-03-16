#!/bin/bash

# Automated Server Setup Script for Hostinger VPS
# Stubborn Gaming Studios - One-Click Setup
# Run this script on your fresh Hostinger VPS as root

set -e  # Exit on error

echo "================================================"
echo "🎮 Stubborn Gaming Studios"
echo "Automated Hostinger VPS Setup"
echo "================================================"
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo "❌ Please run as root: sudo bash server-setup.sh"
    exit 1
fi

echo "⏳ This script will install and configure:"
echo "   - Node.js 18.x"
echo "   - Python 3.10+"
echo "   - MongoDB 6.0"
echo "   - Nginx"
echo "   - PM2"
echo "   - SSL (Certbot)"
echo "   - Firewall (UFW)"
echo ""
read -p "Continue? (y/n) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Setup cancelled"
    exit 1
fi

# Get domain information
echo ""
echo "📝 Configuration:"
read -p "Enter your domain name (e.g., stubborngamingstudios.com): " DOMAIN
read -p "Enter your email for SSL certificate: " EMAIL

if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
    echo "❌ Domain and email are required"
    exit 1
fi

echo ""
echo "================================================"
echo "Starting installation..."
echo "================================================"
echo ""

# Update system
echo "📦 [1/9] Updating system packages..."
apt update && apt upgrade -y
apt install -y curl wget git vim ufw fail2ban software-properties-common

# Configure firewall
echo "🔒 [2/9] Configuring firewall..."
ufw --force reset
ufw default deny incoming
ufw default allow outgoing
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
echo "✅ Firewall configured"

# Install Node.js
echo "📦 [3/9] Installing Node.js 18.x..."
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs
npm install -g yarn pm2
echo "✅ Node.js $(node --version) installed"

# Install Python
echo "🐍 [4/9] Installing Python..."
apt install -y python3 python3-pip python3-venv python3-dev build-essential
echo "✅ Python $(python3 --version) installed"

# Install MongoDB
echo "🍃 [5/9] Installing MongoDB..."
curl -fsSL https://pgp.mongodb.com/server-6.0.asc | \
   gpg --dearmor -o /etc/apt/trusted.gpg.d/mongodb-server-6.0.gpg
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | \
   tee /etc/apt/sources.list.d/mongodb-org-6.0.list
apt update
apt install -y mongodb-org
systemctl start mongod
systemctl enable mongod
echo "✅ MongoDB installed and running"

# Install Nginx
echo "🌐 [6/9] Installing Nginx..."
apt install -y nginx
systemctl start nginx
systemctl enable nginx
echo "✅ Nginx installed and running"

# Install Certbot
echo "🔐 [7/9] Installing Certbot..."
apt install -y certbot python3-certbot-nginx
echo "✅ Certbot installed"

# Create application directory
echo "📁 [8/9] Creating application directory..."
mkdir -p /var/www/stubborngaming
mkdir -p /var/log/pm2
mkdir -p /var/www/letsencrypt
chown -R www-data:www-data /var/www/letsencrypt
echo "✅ Directories created"

# Setup PM2
echo "⚙️  [9/9] Configuring PM2..."
pm2 startup systemd -u root --hp /root
echo "✅ PM2 configured"

echo ""
echo "================================================"
echo "✅ Server Setup Complete!"
echo "================================================"
echo ""
echo "📊 Installed Software:"
echo "   Node.js: $(node --version)"
echo "   npm: $(npm --version)"
echo "   Python: $(python3 --version)"
echo "   MongoDB: $(mongod --version | head -1)"
echo "   Nginx: $(nginx -v 2>&1)"
echo "   PM2: $(pm2 --version)"
echo ""
echo "🔧 Next Steps:"
echo "================================================"
echo ""
echo "1. Upload your application files to /var/www/stubborngaming/"
echo ""
echo "   From your local machine:"
echo "   scp frontend.tar.gz root@$HOSTNAME:/var/www/stubborngaming/"
echo "   scp backend.tar.gz root@$HOSTNAME:/var/www/stubborngaming/"
echo ""
echo "2. Extract files:"
echo "   cd /var/www/stubborngaming"
echo "   tar -xzf frontend.tar.gz -C frontend/"
echo "   tar -xzf backend.tar.gz -C backend/"
echo ""
echo "3. Configure DNS:"
echo "   Point $DOMAIN to this server's IP: $(curl -s ifconfig.me)"
echo ""
echo "4. Wait for DNS propagation (1-24 hours)"
echo ""
echo "5. Complete setup following HOSTINGER_DEPLOYMENT_GUIDE.md"
echo "   (Sections: Phase 5 onwards)"
echo ""
echo "================================================"
echo "📝 Important Information:"
echo "================================================"
echo "Server IP: $(curl -s ifconfig.me)"
echo "Domain: $DOMAIN"
echo "Email: $EMAIL"
echo "App Directory: /var/www/stubborngaming"
echo ""
echo "Services Status:"
systemctl status mongod --no-pager | head -3
systemctl status nginx --no-pager | head -3
echo ""
echo "✅ Your server is ready for application deployment!"
echo ""
