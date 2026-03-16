# 🚀 Hostinger Deployment Package - Quick Start Guide

## What You Have

Your complete deployment package is ready in `/app/deployment/` with everything needed to deploy to Hostinger.

## 📦 Package Contents

| File | Size | Purpose |
|------|------|---------|
| `frontend.tar.gz` | 249KB | Your React website (all pages, components, assets) |
| `backend.tar.gz` | 1.7KB | Your FastAPI backend server |
| `HOSTINGER_DEPLOYMENT_GUIDE.md` | 19KB | **Complete step-by-step guide** (12 phases) |
| `server-setup.sh` | 4.9KB | **Automated server setup script** |
| `quick-start.sh` | 1.1KB | Quick file extraction script |
| `env-template.txt` | 726B | Environment variables template |
| `pre-deployment-checklist.md` | 1.5KB | Pre-deployment checklist |

**Total Package Size:** 308KB

---

## 🎯 Two Deployment Options

### Option 1: Automated Setup (Recommended - Easiest) ⭐

**Time Required:** 2-3 hours + 24 hours DNS propagation

1. **Download deployment package to your computer**
2. **Access your Hostinger VPS via SSH**
3. **Upload & run the automated script:**
   ```bash
   # Upload server setup script
   scp deployment/server-setup.sh root@your-vps-ip:/root/
   
   # SSH into VPS
   ssh root@your-vps-ip
   
   # Run automated setup
   bash /root/server-setup.sh
   ```
4. **Follow the prompts** (enter domain and email)
5. **Upload your application files** (frontend.tar.gz and backend.tar.gz)
6. **Continue from Phase 5** in the full guide

### Option 2: Manual Step-by-Step (Advanced Users)

**Time Required:** 3-4 hours + 24 hours DNS propagation

Follow the complete `HOSTINGER_DEPLOYMENT_GUIDE.md` from Phase 1 to Phase 12.

---

## 📥 How to Download Deployment Package

### Method 1: Using SCP (Recommended)

```bash
# From your local computer
scp -r root@current-server-ip:/app/deployment ./stubborn-deployment

# Enter your server password when prompted
# All files will be downloaded to ./stubborn-deployment/
```

### Method 2: Using SFTP (FileZilla, Cyberduck, etc.)

1. Connect to your current server
2. Navigate to `/app/deployment/`
3. Download entire folder to your local computer

### Method 3: Individual Files

Download each file separately if needed.

---

## ⚡ Quick Start Steps (Automated Path)

### Step 1: Prepare (15 minutes)

```bash
# Download deployment package
scp -r root@current-ip:/app/deployment ./stubborn-deployment
cd stubborn-deployment

# Read the checklist
cat pre-deployment-checklist.md
```

### Step 2: Setup VPS (30 minutes)

```bash
# Upload setup script to your Hostinger VPS
scp server-setup.sh root@hostinger-vps-ip:/root/

# SSH into Hostinger VPS
ssh root@hostinger-vps-ip

# Run setup script
bash /root/server-setup.sh
# Enter your domain: stubborngamingstudios.com
# Enter your email: your-email@example.com

# Wait for installation to complete
```

**The script installs:**
- ✅ Node.js 18.x + Yarn + PM2
- ✅ Python 3.10+ + pip
- ✅ MongoDB 6.0
- ✅ Nginx
- ✅ SSL (Certbot)
- ✅ Firewall (UFW)

### Step 3: Upload Application (20 minutes)

```bash
# From your local machine
cd stubborn-deployment

# Upload application files
scp frontend.tar.gz root@hostinger-vps-ip:/var/www/stubborngaming/
scp backend.tar.gz root@hostinger-vps-ip:/var/www/stubborngaming/

# SSH back into VPS
ssh root@hostinger-vps-ip

# Extract files
cd /var/www/stubborngaming
mkdir frontend backend
tar -xzf frontend.tar.gz -C frontend/
tar -xzf backend.tar.gz -C backend/
```

### Step 4: Configure Application (40 minutes)

```bash
# Configure Frontend
cd /var/www/stubborngaming/frontend

# Create .env file
cat > .env << EOF
REACT_APP_BACKEND_URL=https://stubborngamingstudios.com
WDS_SOCKET_PORT=443
ENABLE_HEALTH_CHECK=false
EOF

# Install and build
yarn install
yarn build

# Configure Backend
cd /var/www/stubborngaming/backend

# Create .env file
cat > .env << EOF
DB_NAME=stubborn_gaming_prod
CORS_ORIGINS=https://stubborngamingstudios.com,https://www.stubborngamingstudios.com
MONGO_URL=mongodb://localhost:27017/
EOF

# Setup virtual environment
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Step 5: Configure Nginx (15 minutes)

```bash
# Follow Section "Phase 7: Configure Nginx" in the full guide
# Copy the Nginx configuration provided
# Test and reload Nginx
```

### Step 6: Setup PM2 (10 minutes)

```bash
# Follow Section "Phase 8: Setup Process Management" in the full guide
# Create ecosystem.config.js
# Start backend with PM2
```

### Step 7: Configure DNS (5 minutes + 24 hours wait)

**In Hostinger Control Panel:**
1. Go to DNS settings
2. Add A record: `@` → Your VPS IP
3. Add A record: `www` → Your VPS IP
4. Save and wait for propagation

### Step 8: Install SSL (10 minutes)

```bash
# After DNS propagates, run:
sudo certbot certonly --standalone \
  -d stubborngamingstudios.com \
  -d www.stubborngamingstudios.com \
  --email your-email@example.com \
  --agree-tos

# Update Nginx config for HTTPS
# Follow "Phase 10: Install SSL Certificate" in full guide
```

### Step 9: Test & Verify (15 minutes)

```bash
# Test website
curl https://stubborngamingstudios.com
curl https://stubborngamingstudios.com/api/
curl https://stubborngamingstudios.com/app-ads.txt

# Check services
pm2 status
sudo systemctl status nginx
sudo systemctl status mongod

# Visit in browser:
# https://stubborngamingstudios.com
```

---

## 📋 Pre-Deployment Checklist

Before you begin, make sure you have:

- [ ] Hostinger VPS purchased (2GB+ RAM recommended)
- [ ] Domain name (stubborngamingstudios.com)
- [ ] SSH access to VPS (IP, username, password/key)
- [ ] Email address for SSL certificate
- [ ] Downloaded deployment package
- [ ] Read through HOSTINGER_DEPLOYMENT_GUIDE.md

---

## 🎯 What Gets Deployed

### Your Website Includes:
- ✅ Homepage with hero, stats, games, services, clients, vision, contact
- ✅ Privacy Policy page (/privacy-policy)
- ✅ app-ads.txt file
- ✅ 4 Real games with Play Store data
- ✅ 4 Major clients (Isha, Elevage, Voodoo, Crazy Labs)
- ✅ Contact form (frontend ready, backend to be integrated)
- ✅ Official Google Play & App Store badges
- ✅ Responsive design (mobile + desktop)
- ✅ Company logo and branding
- ✅ All animations and effects

### Technical Stack:
- **Frontend:** React 19, Tailwind CSS, Shadcn UI
- **Backend:** FastAPI, Python
- **Database:** MongoDB
- **Web Server:** Nginx
- **Process Manager:** PM2
- **SSL:** Let's Encrypt (Certbot)

---

## ⏱️ Time Breakdown

| Phase | Duration | Details |
|-------|----------|---------|
| **Download Package** | 5 min | Download deployment files |
| **VPS Setup** | 30 min | Run server-setup.sh script |
| **Upload Files** | 20 min | Transfer application files |
| **Configure App** | 40 min | Setup frontend & backend |
| **Configure Nginx** | 15 min | Web server configuration |
| **Setup PM2** | 10 min | Process management |
| **DNS Configuration** | 5 min | Update domain records |
| **DNS Propagation** | **1-24 hrs** | Wait for DNS to propagate |
| **SSL Installation** | 10 min | Install HTTPS certificate |
| **Testing** | 15 min | Verify everything works |

**Total Active Work:** ~2.5 hours  
**Total with DNS Wait:** 1-2 days

---

## 🆘 Troubleshooting Quick Reference

### Backend Won't Start
```bash
pm2 logs stubborn-backend --lines 100
# Check for errors, usually Python dependencies or .env issues
```

### 502 Bad Gateway
```bash
# Check if backend is running
pm2 status
# Check backend port
sudo netstat -tlnp | grep 8001
```

### Website Not Loading
```bash
# Check Nginx
sudo systemctl status nginx
sudo nginx -t
# Check Nginx logs
sudo tail -100 /var/log/nginx/stubborngaming-error.log
```

### SSL Issues
```bash
# Check certificate
sudo certbot certificates
# Renew manually if needed
sudo certbot renew --force-renewal
```

### MongoDB Connection Error
```bash
# Check MongoDB
sudo systemctl status mongod
# Check logs
sudo tail -100 /var/log/mongodb/mongod.log
```

---

## 🔒 Security Notes

✅ **Automated script configures:**
- Firewall (UFW) with only necessary ports open
- Fail2ban for SSH protection
- MongoDB running on localhost only (not exposed)

⚠️ **After deployment, also do:**
- Change default SSH port (optional)
- Setup SSH key authentication
- Disable root login
- Regular security updates

---

## 📞 Support & Help

### Documentation
- **Full Guide:** HOSTINGER_DEPLOYMENT_GUIDE.md (complete 12-phase guide)
- **Checklist:** pre-deployment-checklist.md
- **Environment:** env-template.txt

### If Something Goes Wrong
1. **Check logs:** All services have detailed logs
2. **Rollback:** Your Emergent deployment is still running as backup
3. **Hostinger Support:** 24/7 support available
4. **Community:** Stack Overflow, Reddit r/webdev

### Emergency Contacts
- Hostinger Support: https://www.hostinger.com/support
- Live Chat: Available in Hostinger panel

---

## ✅ Success Criteria

Your deployment is successful when:

- [ ] https://stubborngamingstudios.com loads
- [ ] All pages work (home, privacy-policy)
- [ ] Games section shows all 4 games
- [ ] Clients section displays logos
- [ ] Store badges work correctly
- [ ] app-ads.txt accessible
- [ ] SSL certificate shows (padlock icon)
- [ ] Backend API responds: /api/
- [ ] Mobile responsive design works
- [ ] No console errors in browser

---

## 🎉 What Happens After Deployment

### Immediate (Day 1)
- [ ] Website is live on your domain
- [ ] SSL certificate active (HTTPS)
- [ ] All pages accessible
- [ ] MongoDB storing data

### Short Term (Week 1)
- [ ] Monitor server performance
- [ ] Check error logs
- [ ] Verify backup scripts
- [ ] Setup monitoring (UptimeRobot)

### Long Term (Month 1+)
- [ ] Implement contact form email integration
- [ ] Add Google Analytics
- [ ] Setup automated backups
- [ ] Regular security updates
- [ ] Performance optimization

---

## 📈 Next Steps After Going Live

1. **Monitoring**
   - Setup UptimeRobot or Pingdom
   - Configure error alerts
   - Monitor server resources

2. **Analytics**
   - Add Google Analytics
   - Setup Search Console
   - Track conversions

3. **Backups**
   - Automated daily backups
   - Test restore process
   - Offsite backup storage

4. **Performance**
   - CDN for static assets
   - Image optimization
   - Caching optimization

5. **Email Integration**
   - Setup SendGrid or SMTP
   - Integrate contact form
   - Test email delivery

---

## 💡 Pro Tips

1. **Keep Emergent Running:** Don't delete your Emergent deployment until Hostinger is fully tested (1-2 weeks)

2. **Test First:** After each phase, test before moving to next

3. **Document Everything:** Note down passwords, IPs, configurations

4. **Backup Before Changes:** Always backup before making changes

5. **Monitor Resources:** Check disk space and memory regularly

---

## 📚 Additional Resources

### Included in Package
- Complete deployment guide (19KB)
- Automated setup script
- Environment templates
- Pre-deployment checklist

### External Resources
- Nginx Documentation: https://nginx.org/en/docs/
- PM2 Guide: https://pm2.keymetrics.io/docs/
- MongoDB Manual: https://docs.mongodb.com/
- Let's Encrypt: https://letsencrypt.org/docs/

---

## 🎯 Final Checklist Before You Start

- [ ] Downloaded deployment package
- [ ] Read HOSTINGER_DEPLOYMENT_GUIDE.md overview
- [ ] Have VPS access credentials ready
- [ ] Domain DNS can be updated
- [ ] Email ready for SSL certificate
- [ ] 3-4 hours available for active work
- [ ] Backup plan ready (Emergent still running)

---

**Ready to deploy?**

1. Start with `pre-deployment-checklist.md`
2. Run `server-setup.sh` on your VPS
3. Follow the steps above
4. Reference full guide when needed

**Good luck! 🚀**

Your website will be live at https://stubborngamingstudios.com soon!

---

*Generated: $(date)*  
*Package Version: 1.0*  
*Stubborn Gaming Studios - Deployment Package*
