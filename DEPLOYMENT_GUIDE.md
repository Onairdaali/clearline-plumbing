# 🚀 Deployment Guide - ClearLine Plumbing Website

## 🎯 **Quick Deploy to Vercel (Recommended)**

### **Step 1: Prepare Your Files**
Your website is ready for deployment! All files are properly configured.

### **Step 2: Create GitHub Repository**
1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name it: `clearline-plumbing-website`
4. Make it **Public** (required for free Vercel)
5. Click "Create repository"

### **Step 3: Upload Your Website**
1. **Download your website files** from your computer
2. **Upload to GitHub:**
   - Click "uploading an existing file"
   - Drag and drop all files from your `clearline-plumbing` folder
   - Click "Commit changes"

### **Step 4: Deploy to Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → "Continue with GitHub"
3. Click "New Project"
4. Find and select `clearline-plumbing-website`
5. Click "Deploy"

### **Step 5: Your Website is Live!**
- **URL**: `https://clearline-plumbing-website.vercel.app`
- **Automatic updates**: Every time you update GitHub, Vercel redeploys
- **Free hosting**: No cost for basic usage

## 🌐 **Custom Domain Setup**

### **Option 1: Free Subdomain**
Your website will be available at:
`https://clearline-plumbing-website.vercel.app`

### **Option 2: Custom Domain (Recommended)**
1. **Buy a domain** (e.g., `clearlineplumbing.co.ke`)
2. **In Vercel dashboard:**
   - Go to your project
   - Click "Settings" → "Domains"
   - Add your domain
   - Follow DNS instructions

## 📧 **Complete EmailJS Setup After Deployment**

### **Step 1: Set Up EmailJS**
1. Follow `EMAILJS_SETUP_GUIDE.md`
2. Get your credentials

### **Step 2: Update Live Website**
1. **In Vercel dashboard:**
   - Go to your project
   - Click "Deployments"
   - Click "Redeploy" after updating code

2. **Or automatic deployment:**
   - Update files in GitHub
   - Vercel automatically redeploys

## 🗺 **Google Maps Setup After Deployment**

### **Step 1: Get API Key**
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create project or select existing
3. Enable "Maps JavaScript API"
4. Create API key

### **Step 2: Update Website**
1. Update `src/app/contact/page.tsx` with your API key
2. Push changes to GitHub
3. Vercel automatically redeploys

## 💰 **Cost Breakdown**

### **Vercel (Recommended)**
- **Free Tier**: $0/month
- **Pro Plan**: $20/month (if needed)
- **Custom Domain**: ~$10-15/year

### **Domain Registration**
- **.co.ke**: ~$15-25/year
- **.com**: ~$10-15/year
- **.ke**: ~$20-30/year

## 🔧 **Alternative Hosting Options**

### **Netlify (Free Alternative)**
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `.next`
7. Click "Deploy site"

### **Railway (Good for Future Features)**
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project
4. Select your repository
5. Deploy automatically

## 📱 **Mobile Testing**

### **Test Your Live Website**
1. **Desktop**: Visit your Vercel URL
2. **Mobile**: Use phone or browser dev tools
3. **Test all pages:**
   - Home page
   - Contact form
   - Emergency page
   - All navigation links

## 🚨 **Important Notes**

### **Before Going Live**
- [ ] Test contact form with EmailJS
- [ ] Add Google Maps API key
- [ ] Replace placeholder images
- [ ] Update business information
- [ ] Test on mobile devices

### **After Going Live**
- [ ] Share your website URL
- [ ] Add to Google My Business
- [ ] Share on social media
- [ ] Monitor contact form submissions
- [ ] Respond to customer inquiries

## 📞 **Support**

### **If You Need Help**
1. **Vercel Issues**: Check Vercel documentation
2. **Website Issues**: Contact your developer
3. **Domain Issues**: Contact your domain registrar

### **Useful Links**
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [EmailJS Setup](https://www.emailjs.com/docs)

## ✅ **Deployment Checklist**

- [ ] GitHub repository created
- [ ] Website files uploaded to GitHub
- [ ] Vercel account created
- [ ] Project deployed to Vercel
- [ ] Website accessible at Vercel URL
- [ ] All pages working correctly
- [ ] Contact form functional
- [ ] Mobile responsive
- [ ] Custom domain configured (optional)
- [ ] Google My Business updated
- [ ] Social media updated

---

**🎉 Congratulations! Your ClearLine Plumbing website is now live and ready to attract customers in Migori County!**

**Website URL**: [Your Vercel URL]
**Business**: ClearLine Plumbing
**Service Area**: Migori County, Kenya 