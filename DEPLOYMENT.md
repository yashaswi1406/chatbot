# Deployment Guide

## 🚀 Production Deployment Options

### 1. Traditional VPS/Server Deployment

#### Prerequisites
- Ubuntu 20.04+ or similar Linux distribution
- Node.js 16+ installed
- Nginx (recommended)
- PM2 process manager
- SSL certificate (Let's Encrypt recommended)

#### Step-by-Step Deployment

1. **Server Setup**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 globally
sudo npm install -g pm2

# Install Nginx
sudo apt install nginx -y
```

2. **Clone and Setup Application**
```bash
# Clone repository
git clone https://github.com/fearagencycontact-eng/llama-ai-chatbot.git
cd llama-ai-chatbot

# Install backend dependencies
cd backend
npm install --production

# Install frontend dependencies and build
cd ../frontend
npm install
npm run build

# Setup environment variables
cd ../backend
cp .env.example .env
nano .env  # Add your API keys
```

3. **Configure PM2**
```bash
# Create PM2 ecosystem file
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'ai-chatbot-backend',
    script: './backend/server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    }
  }]
}
EOF

# Start application with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

4. **Configure Nginx**
```bash
# Create Nginx configuration
sudo nano /etc/nginx/sites-available/ai-chatbot

# Add this configuration:
server {
    listen 80;
    server_name your-domain.com;

    # Frontend (React build)
    location / {
        root /path/to/llama-ai-chatbot/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/ai-chatbot /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

5. **SSL Certificate (Let's Encrypt)**
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

### 2. Docker Deployment

#### Dockerfile (Backend)
```dockerfile
# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

#### Dockerfile (Frontend)
```dockerfile
# frontend/Dockerfile
FROM node:18-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose
```yaml
# docker-compose.yml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - LLAMA_API_KEY=${LLAMA_API_KEY}
      - SEARCH_API_KEY=${SEARCH_API_KEY}
    restart: unless-stopped

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend
    restart: unless-stopped
```

### 3. Vercel Deployment (Frontend Only)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd frontend
vercel --prod

# Configure environment variables in Vercel dashboard
# Update API base URL to your backend server
```

### 4. Railway Deployment

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### 5. Heroku Deployment

#### Backend (Heroku)
```bash
# Install Heroku CLI
# Create Heroku app
heroku create your-app-name-backend

# Set environment variables
heroku config:set LLAMA_API_KEY=your_key
heroku config:set SEARCH_API_KEY=your_key

# Deploy
git subtree push --prefix backend heroku main
```

#### Frontend (Netlify)
```bash
# Build and deploy to Netlify
cd frontend
npm run build

# Upload dist folder to Netlify
# Configure environment variables in Netlify dashboard
```

## 🔧 Environment Configuration

### Production Environment Variables

```env
# Backend (.env)
NODE_ENV=production
LLAMA_API_KEY=your_production_api_key
SEARCH_API_KEY=your_production_search_key
PORT=5000
CORS_ORIGIN=https://your-domain.com
```

### Frontend Configuration

Update `frontend/vite.config.js` for production:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.NODE_ENV === 'production' 
          ? 'https://your-backend-domain.com'
          : 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
})
```

## 📊 Monitoring and Maintenance

### PM2 Monitoring
```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs

# Restart application
pm2 restart ai-chatbot-backend

# Update application
git pull
npm install --production
pm2 restart ai-chatbot-backend
```

### Nginx Logs
```bash
# Access logs
sudo tail -f /var/log/nginx/access.log

# Error logs
sudo tail -f /var/log/nginx/error.log
```

### Health Checks
```bash
# Backend health
curl https://your-domain.com/api/health

# Frontend health
curl https://your-domain.com
```

## 🔒 Security Considerations

1. **Environment Variables**: Never commit API keys to version control
2. **CORS**: Configure proper CORS origins for production
3. **Rate Limiting**: Implement rate limiting for API endpoints
4. **SSL**: Always use HTTPS in production
5. **Firewall**: Configure firewall to only allow necessary ports
6. **Updates**: Keep dependencies updated regularly

## 📈 Performance Optimization

1. **Frontend**: Enable gzip compression in Nginx
2. **Backend**: Use clustering with PM2
3. **Caching**: Implement Redis for session storage
4. **CDN**: Use CDN for static assets
5. **Database**: Consider PostgreSQL for chat history in production

## 🚨 Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 80, 443, 5000 are available
2. **API key errors**: Verify API keys are correctly set
3. **CORS errors**: Check CORS configuration
4. **SSL issues**: Verify certificate installation
5. **Memory issues**: Monitor server resources with `htop`

### Logs Location
- PM2 logs: `~/.pm2/logs/`
- Nginx logs: `/var/log/nginx/`
- Application logs: Check PM2 logs

This deployment guide covers the most common deployment scenarios. Choose the option that best fits your infrastructure and requirements.