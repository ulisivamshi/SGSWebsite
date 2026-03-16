# 🚀 Complete Hostinger Deployment Guide
# Stubborn Gaming Studios Website

## Prerequisites Checklist
- [ ] Hostinger VPS plan (minimum 2GB RAM recommended)
- [ ] Domain name configured in Hostinger
- [ ] SSH access credentials to your VPS
- [ ] Basic command line knowledge

---

## Phase 1: Prepare Code for Export

### Step 1: Download Code from Current Environment

You'll need to download these directories from your current Emergent environment:

```
Required Files:
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── craco.config.js
│   └── tailwind.config.js
├── backend/
│   ├── server.py
│   ├── requirements.txt
│   └── .env (create new with production values)
└── deployment/
    └── (scripts we'll create)
```

### Step 2: Create Deployment Package

Run these commands to create a deployment-ready package:

```bash
# Create deployment directory
mkdir -p /app/deployment

# Create archive of frontend (excluding node_modules)
cd /app/frontend
tar -czf /app/deployment/frontend.tar.gz \
  --exclude='node_modules' \
  --exclude='build' \
  --exclude='.git' \
  .

# Create archive of backend
cd /app/backend
tar -czf /app/deployment/backend.tar.gz \
  --exclude='__pycache__' \
  --exclude='.git' \
  --exclude='venv' \
  .

# List created files
ls -lh /app/deployment/
```

**Download these files to your local computer:**
- `/app/deployment/frontend.tar.gz`
- `/app/deployment/backend.tar.gz`

---

## Phase 2: Hostinger VPS Initial Setup

### Step 1: Access Your VPS

```bash
# SSH into your Hostinger VPS
ssh root@your-vps-ip

# Update password if needed
passwd

# Create deployment user (recommended for security)
adduser deploy
usermod -aG sudo deploy
su - deploy
```

### Step 2: System Updates

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install essential tools
sudo apt install -y curl wget git vim ufw fail2ban
```

### Step 3: Configure Firewall

```bash
# Configure UFW firewall
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status
```

---

## Phase 3: Install Required Software

### Install Node.js (v18.x LTS)

```bash
# Add NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -

# Install Node.js and npm
sudo apt-get install -y nodejs

# Verify installation
node --version  # Should show v18.x.x
npm --version   # Should show 9.x.x

# Install Yarn (recommended for React)
sudo npm install -g yarn
```

### Install Python 3.10+

```bash
# Install Python and pip
sudo apt install -y python3 python3-pip python3-venv python3-dev

# Verify installation
python3 --version  # Should show 3.10+
pip3 --version
```

### Install MongoDB

```bash
# Import MongoDB GPG key
curl -fsSL https://pgp.mongodb.com/server-6.0.asc | \
   sudo gpg --dearmor -o /etc/apt/trusted.gpg.d/mongodb-server-6.0.gpg

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu $(lsb_release -cs)/mongodb-org/6.0 multiverse" | \
   sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Update and install
sudo apt update
sudo apt install -y mongodb-org

# Start and enable MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
sudo systemctl status mongod

# Verify MongoDB is running
mongosh --eval "db.runCommand({ connectionStatus: 1 })"
```

### Install Nginx

```bash
# Install Nginx
sudo apt install -y nginx

# Start and enable Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
sudo systemctl status nginx
```

### Install PM2 (Process Manager)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Setup PM2 to start on boot
pm2 startup
# Follow the command it outputs
```

---

## Phase 4: Upload and Configure Application

### Step 1: Create Application Directory

```bash
# Create application directory
sudo mkdir -p /var/www/stubborngaming
sudo chown -R $USER:$USER /var/www/stubborngaming
cd /var/www/stubborngaming
```

### Step 2: Upload Code Files

**Option A: Using SCP (from your local machine)**

```bash
# From your local machine, upload the tar files
scp frontend.tar.gz deploy@your-vps-ip:/var/www/stubborngaming/
scp backend.tar.gz deploy@your-vps-ip:/var/www/stubborngaming/
```

**Option B: Using SFTP (FileZilla or similar)**

- Connect to: your-vps-ip
- Port: 22
- Username: deploy
- Upload to: /var/www/stubborngaming/

### Step 3: Extract Files

```bash
cd /var/www/stubborngaming

# Extract frontend
mkdir frontend
tar -xzf frontend.tar.gz -C frontend/
rm frontend.tar.gz

# Extract backend
mkdir backend
tar -xzf backend.tar.gz -C backend/
rm backend.tar.gz

# Verify structure
ls -la
```

---

## Phase 5: Configure Frontend

### Step 1: Install Dependencies

```bash
cd /var/www/stubborngaming/frontend

# Install dependencies
yarn install
# or: npm install

# This may take 5-10 minutes
```

### Step 2: Configure Environment

```bash
# Create production environment file
cat > .env << 'EOF'
REACT_APP_BACKEND_URL=https://stubborngamingstudios.com
WDS_SOCKET_PORT=443
ENABLE_HEALTH_CHECK=false
EOF

# Verify .env file
cat .env
```

### Step 3: Build Production Bundle

```bash
# Build production version
yarn build
# or: npm run build

# This creates an optimized build in the 'build' folder
# Verify build was created
ls -lh build/
```

---

## Phase 6: Configure Backend

### Step 1: Create Virtual Environment

```bash
cd /var/www/stubborngaming/backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Verify activation (should show venv path)
which python
```

### Step 2: Install Dependencies

```bash
# Install Python packages
pip install --upgrade pip
pip install -r requirements.txt

# Verify installations
pip list
```

### Step 3: Configure Environment

```bash
# Create production environment file
cat > .env << 'EOF'
DB_NAME=stubborn_gaming_prod
CORS_ORIGINS=https://stubborngamingstudios.com,https://www.stubborngamingstudios.com
MONGO_URL=mongodb://localhost:27017/
EOF

# Verify .env file
cat .env
```

### Step 4: Test Backend Locally

```bash
# Test if backend starts
uvicorn server:app --host 127.0.0.1 --port 8001

# Open another terminal and test
curl http://localhost:8001/api/

# Stop the test server (Ctrl+C)
```

---

## Phase 7: Configure Nginx

### Step 1: Create Nginx Configuration

```bash
# Create Nginx config file
sudo nano /etc/nginx/sites-available/stubborngaming
```

**Paste this configuration:**

```nginx
# Upstream for FastAPI backend
upstream fastapi_backend {
    server 127.0.0.1:8001;
}

# HTTP server (redirect to HTTPS after SSL is configured)
server {
    listen 80;
    listen [::]:80;
    server_name stubborngamingstudios.com www.stubborngamingstudios.com;

    # For Let's Encrypt verification
    location /.well-known/acme-challenge/ {
        root /var/www/letsencrypt;
    }

    # Temporary: serve the site (will redirect to HTTPS after SSL)
    root /var/www/stubborngaming/frontend/build;
    index index.html;

    # Frontend - React Router
    location / {
        try_files $uri $uri/ /index.html;
        add_header Cache-Control "public, max-age=3600";
    }

    # Backend API
    location /api {
        proxy_pass http://fastapi_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 300s;
        proxy_connect_timeout 75s;
    }

    # Static files
    location /static {
        alias /var/www/stubborngaming/frontend/build/static;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # app-ads.txt (plain text)
    location = /app-ads.txt {
        alias /var/www/stubborngaming/frontend/build/app-ads.txt;
        types { text/plain txt; }
        add_header Content-Type text/plain;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Logging
    access_log /var/log/nginx/stubborngaming-access.log;
    error_log /var/log/nginx/stubborngaming-error.log;
}
```

### Step 2: Enable Site

```bash
# Create symbolic link to enable site
sudo ln -s /etc/nginx/sites-available/stubborngaming /etc/nginx/sites-enabled/

# Remove default site
sudo rm /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# If test passes, reload Nginx
sudo systemctl reload nginx
```

### Step 3: Create Let's Encrypt Directory

```bash
# Create directory for SSL verification
sudo mkdir -p /var/www/letsencrypt
sudo chown -R www-data:www-data /var/www/letsencrypt
```

---

## Phase 8: Setup Process Management

### Step 1: Create PM2 Ecosystem File

```bash
cd /var/www/stubborngaming

# Create PM2 ecosystem file
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'stubborn-backend',
    cwd: '/var/www/stubborngaming/backend',
    script: '/var/www/stubborngaming/backend/venv/bin/uvicorn',
    args: 'server:app --host 0.0.0.0 --port 8001 --workers 2',
    interpreter: 'none',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PYTHONPATH: '/var/www/stubborngaming/backend'
    },
    error_file: '/var/log/pm2/stubborn-backend-error.log',
    out_file: '/var/log/pm2/stubborn-backend-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z'
  }]
};
EOF
```

### Step 2: Start Backend with PM2

```bash
# Create PM2 log directory
sudo mkdir -p /var/log/pm2
sudo chown -R $USER:$USER /var/log/pm2

# Start application
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Check status
pm2 status

# View logs
pm2 logs stubborn-backend --lines 50
```

---

## Phase 9: Configure Domain DNS

### In Hostinger Control Panel:

1. **Go to DNS/Name Servers**
2. **Add/Update A Records:**

```
Type: A
Name: @
Value: YOUR_VPS_IP_ADDRESS
TTL: 14400

Type: A  
Name: www
Value: YOUR_VPS_IP_ADDRESS
TTL: 14400
```

3. **Save Changes**
4. **Wait 1-24 hours for DNS propagation**

### Verify DNS Propagation:

```bash
# From any computer, check DNS
dig stubborngamingstudios.com
dig www.stubborngamingstudios.com

# Or use online tool: https://dnschecker.org/
```

---

## Phase 10: Install SSL Certificate

### Step 1: Install Certbot

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Stop Nginx temporarily
sudo systemctl stop nginx
```

### Step 2: Obtain Certificate

```bash
# Get SSL certificate
sudo certbot certonly --standalone \
  -d stubborngamingstudios.com \
  -d www.stubborngamingstudios.com \
  --email your-email@example.com \
  --agree-tos \
  --no-eff-email

# Start Nginx again
sudo systemctl start nginx
```

### Step 3: Update Nginx for HTTPS

```bash
# Edit Nginx config
sudo nano /etc/nginx/sites-available/stubborngaming
```

**Update to this configuration:**

```nginx
# Upstream for FastAPI backend
upstream fastapi_backend {
    server 127.0.0.1:8001;
}

# HTTP - Redirect to HTTPS
server {
    listen 80;
    listen [::]:80;
    server_name stubborngamingstudios.com www.stubborngamingstudios.com;

    # Let's Encrypt verification
    location /.well-known/acme-challenge/ {
        root /var/www/letsencrypt;
    }

    # Redirect all HTTP to HTTPS
    location / {
        return 301 https://$server_name$request_uri;
    }
}

# HTTPS
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name stubborngamingstudios.com www.stubborngamingstudios.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/stubborngamingstudios.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/stubborngamingstudios.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;
    ssl_ciphers 'ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256';

    root /var/www/stubborngaming/frontend/build;
    index index.html;

    # Frontend - React Router
    location / {
        try_files $uri $uri/ /index.html;
        add_header Cache-Control "public, max-age=3600";
    }

    # Backend API
    location /api {
        proxy_pass http://fastapi_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 300s;
        proxy_connect_timeout 75s;
    }

    # Static files
    location /static {
        alias /var/www/stubborngaming/frontend/build/static;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # app-ads.txt
    location = /app-ads.txt {
        alias /var/www/stubborngaming/frontend/build/app-ads.txt;
        types { text/plain txt; }
        add_header Content-Type text/plain;
    }

    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Logging
    access_log /var/log/nginx/stubborngaming-access.log;
    error_log /var/log/nginx/stubborngaming-error.log;
}
```

### Step 4: Test and Reload

```bash
# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx

# Setup auto-renewal
sudo certbot renew --dry-run
```

---

## Phase 11: Verification & Testing

### Test Your Website

```bash
# Test HTTP redirect
curl -I http://stubborngamingstudios.com

# Test HTTPS
curl -I https://stubborngamingstudios.com

# Test backend API
curl https://stubborngamingstudios.com/api/

# Test app-ads.txt
curl https://stubborngamingstudios.com/app-ads.txt
```

### Visit in Browser:

- https://stubborngamingstudios.com
- https://stubborngamingstudios.com/privacy-policy
- https://stubborngamingstudios.com/app-ads.txt

---

## Phase 12: Monitoring & Maintenance

### Setup Monitoring Commands

```bash
# Check PM2 status
pm2 status
pm2 logs

# Check Nginx status
sudo systemctl status nginx
sudo tail -f /var/log/nginx/stubborngaming-error.log

# Check MongoDB
sudo systemctl status mongod
mongosh

# Check disk space
df -h

# Check memory
free -h

# Check system resources
htop
```

### Setup Log Rotation

```bash
# Create logrotate config
sudo nano /etc/logrotate.d/stubborngaming
```

Add:

```
/var/log/nginx/stubborngaming-*.log {
    daily
    missingok
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 www-data adm
    sharedscripts
    postrotate
        [ -f /var/run/nginx.pid ] && kill -USR1 `cat /var/run/nginx.pid`
    endscript
}
```

---

## Quick Reference Commands

### Restart Services

```bash
# Restart backend
pm2 restart stubborn-backend

# Restart Nginx
sudo systemctl restart nginx

# Restart MongoDB
sudo systemctl restart mongod
```

### Update Application

```bash
# Update frontend
cd /var/www/stubborngaming/frontend
git pull  # if using git
yarn install
yarn build
sudo systemctl reload nginx

# Update backend
cd /var/www/stubborngaming/backend
git pull  # if using git
source venv/bin/activate
pip install -r requirements.txt
pm2 restart stubborn-backend
```

### View Logs

```bash
# Backend logs
pm2 logs stubborn-backend

# Nginx access logs
sudo tail -f /var/log/nginx/stubborngaming-access.log

# Nginx error logs
sudo tail -f /var/log/nginx/stubborngaming-error.log

# System logs
sudo journalctl -u nginx -f
```

---

## Troubleshooting

### Issue: Backend not starting

```bash
# Check logs
pm2 logs stubborn-backend --lines 100

# Test manually
cd /var/www/stubborngaming/backend
source venv/bin/activate
uvicorn server:app --host 0.0.0.0 --port 8001
```

### Issue: 502 Bad Gateway

```bash
# Check if backend is running
pm2 status

# Check backend port
sudo netstat -tlnp | grep 8001

# Check Nginx error logs
sudo tail -100 /var/log/nginx/stubborngaming-error.log
```

### Issue: MongoDB connection failed

```bash
# Check MongoDB status
sudo systemctl status mongod

# Try starting MongoDB
sudo systemctl start mongod

# Check MongoDB logs
sudo tail -100 /var/log/mongodb/mongod.log
```

### Issue: SSL certificate issues

```bash
# Renew certificate manually
sudo certbot renew --force-renewal

# Check certificate expiry
sudo certbot certificates
```

---

## Security Checklist

- [ ] Firewall (UFW) enabled
- [ ] SSH key authentication configured
- [ ] Fail2ban installed and configured
- [ ] MongoDB not exposed to internet
- [ ] Regular system updates scheduled
- [ ] SSL certificate auto-renewal working
- [ ] Non-root user created for deployment
- [ ] Strong passwords used
- [ ] CORS configured properly in backend

---

## Performance Optimization

### Enable Gzip Compression

```bash
sudo nano /etc/nginx/nginx.conf
```

Add in http block:

```nginx
gzip on;
gzip_vary on;
gzip_proxied any;
gzip_comp_level 6;
gzip_types text/plain text/css text/xml text/javascript application/json application/javascript application/xml+rss;
```

### Enable Caching

Already configured in the Nginx config above.

---

## Backup Strategy

### Create Backup Script

```bash
nano /home/deploy/backup.sh
```

Add:

```bash
#!/bin/bash
BACKUP_DIR="/home/deploy/backups"
DATE=$(date +%Y%m%d_%H%M%S)

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup MongoDB
mongodump --out=$BACKUP_DIR/mongodb_$DATE

# Backup application files
tar -czf $BACKUP_DIR/app_$DATE.tar.gz /var/www/stubborngaming

# Keep only last 7 days of backups
find $BACKUP_DIR -type f -mtime +7 -delete

echo "Backup completed: $DATE"
```

```bash
chmod +x /home/deploy/backup.sh

# Add to crontab (daily at 2 AM)
crontab -e
# Add: 0 2 * * * /home/deploy/backup.sh
```

---

## Estimated Timeline

- Phase 1-2: VPS Setup (30 minutes)
- Phase 3: Software Installation (45 minutes)
- Phase 4-6: Application Setup (60 minutes)
- Phase 7-8: Nginx & PM2 (30 minutes)
- Phase 9: DNS Configuration (24 hours for propagation)
- Phase 10: SSL Setup (15 minutes)
- Phase 11-12: Testing & Monitoring (30 minutes)

**Total: ~3.5 hours active work + 24 hours DNS wait**

---

## Support & Resources

- Hostinger Support: https://www.hostinger.com/support
- Nginx Documentation: https://nginx.org/en/docs/
- PM2 Documentation: https://pm2.keymetrics.io/docs/
- MongoDB Documentation: https://docs.mongodb.com/
- Let's Encrypt: https://letsencrypt.org/docs/

---

## Next Steps After Deployment

1. Set up monitoring (UptimeRobot, Pingdom)
2. Configure backup automation
3. Set up error tracking (Sentry)
4. Configure analytics (Google Analytics)
5. Set up email service for contact form
6. Regular security updates schedule

---

**Deployment Date:** _______________
**Domain:** stubborngamingstudios.com
**VPS IP:** _______________
**MongoDB Database:** stubborn_gaming_prod

---

✅ **Congratulations! Your website is now live on Hostinger!**
