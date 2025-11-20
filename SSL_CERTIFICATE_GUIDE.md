# 🔒 SSL Certificate Setup Guide - aletihadtravels.com

**Domain**: aletihadtravels.com
**Date**: 2025-11-19

---

## ⚡ দ্রুত কমান্ড (Quick Reference)

### Linux Server-এ (সুপারিশকৃত)

```bash
# ধাপ 1: Certbot ইনস্টল করুন
sudo apt update
sudo apt install certbot python3-certbot-nginx -y

# ধাপ 2: Certificate তৈরি করুন
sudo certbot --standalone -d aletihadtravels.com -d www.aletihadtravels.com

# ধাপ 3: এক্সপায়ারি চেক করুন
sudo certbot certificates

# ধাপ 4: Auto-renewal test করুন
sudo certbot renew --dry-run
```

### Windows Server-এ

```powershell
# Certbot ইনস্টল করুন
choco install certbot

# Certificate তৈরি করুন
certbot certonly --standalone -d aletihadtravels.com -d www.aletihadtravels.com
```

### OpenSSL Manual (যেকোনো OS-এ)

```bash
# Private Key তৈরি করুন
openssl genrsa -out aletihadtravels.key 2048

# CSR তৈরি করুন
openssl req -new -key aletihadtravels.key -out aletihadtravels.csr
```

---

## 📋 সম্পূর্ণ প্রক্রিয়া (Step-by-Step)

### Step 1: Prerequisites চেক করুন

✓ Domain কন্ট্রোল করছেন কি?
✓ Server-এ port 80 এবং 443 খোলা আছে?
✓ Linux/Windows কোথায় hosting করছেন?

### Step 2: Certbot ইনস্টল করুন

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install certbot -y
```

**CentOS/RHEL:**
```bash
sudo yum install certbot -y
```

**Windows:**
```powershell
choco install certbot
```

### Step 3: Certificate রিকোয়েস্ট করুন

```bash
sudo certbot certonly --standalone \
  -d aletihadtravels.com \
  -d www.aletihadtravels.com \
  -m your-email@example.com \
  --agree-tos \
  --non-interactive
```

### Step 4: Certificate Locations

```
/etc/letsencrypt/live/aletihadtravels.com/
├── privkey.pem       ← Private Key
├── fullchain.pem     ← Full Certificate Chain
├── cert.pem          ← Certificate
└── chain.pem         ← Intermediate Certs
```

### Step 5: Express Server Configure করুন

```javascript
const https = require('https');
const fs = require('fs');
const express = require('express');

const app = express();

// SSL Options
const options = {
  key: fs.readFileSync('/etc/letsencrypt/live/aletihadtravels.com/privkey.pem'),
  cert: fs.readFileSync('/etc/letsencrypt/live/aletihadtravels.com/fullchain.pem')
};

// HTTPS Server
https.createServer(options, app).listen(443, () => {
  console.log('✓ HTTPS running on https://aletihadtravels.com');
});

// HTTP to HTTPS Redirect
express().get('*', (req, res) => {
  res.redirect(`https://${req.headers.host}${req.url}`);
}).listen(80);
```

### Step 6: Auto-Renewal Setup করুন

```bash
# Test করুন
sudo certbot renew --dry-run

# Enable auto-renewal
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer

# Status check করুন
sudo systemctl status certbot.timer
```

---

## 🌐 যদি Vercel-এ Hosting করেন (সবচেয়ে সহজ)

1. **Vercel Dashboard** তে যান
2. **Project Settings** → **Domains** 
3. **Add Domain** ক্লিক করুন
4. `aletihadtravels.com` এবং `www.aletihadtravels.com` যোগ করুন
5. DNS records আপডেট করুন (Vercel দেখাবে)
6. **Done!** ✅ Vercel স্বয়ংক্রিয়ভাবে SSL সেট করবে

---

## 📊 Certificate Status Check

```bash
# সব certificates দেখুন
sudo certbot certificates

# একটি specific certificate বিবরণ
openssl x509 -in /etc/letsencrypt/live/aletihadtravels.com/cert.pem -text

# Expiry date check করুন
sudo certbot certificates | grep "Expiry Date"
```

---

## 🔄 Manual Renewal (যদি auto-renewal কাজ না করে)

```bash
# এক্সপায়ারি থেকে 30 দিন আগে renew হবে
sudo certbot renew

# Force renewal
sudo certbot renew --force-renewal
```

---

## 🆓 Free Certificate Providers

| Provider | Cost | Setup Time | Auto-renewal |
|----------|------|-----------|--------------|
| **Let's Encrypt** | FREE | 5 min | ✅ Yes |
| **Vercel** | FREE | 1 min | ✅ Auto |
| **ZeroSSL** | FREE | 10 min | ✅ Yes |
| **SSL.com** | Paid | 5 min | ✅ Yes |

---

## ❗ সাধারণ সমস্যা ও সমাধান

### সমস্যা 1: Port 80/443 পাওয়া যাচ্ছে না

**সমাধান:**
```bash
# firewall চেক করুন
sudo ufw status

# ports খুলুন
sudo ufw allow 80
sudo ufw allow 443
sudo ufw reload
```

### সমস্যা 2: Domain verification ব্যর্থ

**সমাধান:**
- DNS records সঠিক আছে কি চেক করুন
- DNS propagation অপেক্ষা করুন (24 ঘন্টা পর্যন্ত)
- Manual verification করুন

### সমস্যা 3: Certificate কাজ করছে না

**সমাধান:**
```bash
# সার্ভার restart করুন
sudo systemctl restart nginx
# অথবা
sudo systemctl restart apache2

# Certificate verify করুন
sudo certbot certificates
```

---

## ✅ Verification Checklist

- [ ] Certbot installed আছে
- [ ] Domain DNS সেট আছে
- [ ] Port 80/443 খোলা আছে
- [ ] Certificate তৈরি হয়েছে
- [ ] Server configured আছে
- [ ] Auto-renewal enabled আছে
- [ ] HTTPS এ কাজ করছে
- [ ] Browser সবুজ lock দেখাচ্ছে

---

## 🎯 আপনার পরবর্তী ধাপ

1. আপনার **Server Type** বলুন (Linux/Windows/Vercel)
2. আপনার **Hosting Provider** বলুন (DigitalOcean/AWS/Linode/etc)
3. আপনি কোন **Web Server** ব্যবহার করছেন (Nginx/Apache/None)
4. তারপর আমি **exact commands** দেব

---

## 📞 Quick Help

**যদি Linux Server-এ থাকেন:**
```bash
sudo certbot --standalone -d aletihadtravels.com -d www.aletihadtravels.com
```

**যদি Vercel-এ থাকেন:**
→ Vercel Dashboard-এ Domain add করুন, স্বয়ংক্রিয় হয়ে যাবে

**যদি নিজস্ব Server-এ Apache/Nginx থাকে:**
```bash
# Nginx
sudo certbot --nginx -d aletihadtravels.com -d www.aletihadtravels.com

# Apache
sudo certbot --apache -d aletihadtravels.com -d www.aletihadtravels.com
```

---

**Updated**: 2025-11-19
**Status**: Ready to Deploy ✅
