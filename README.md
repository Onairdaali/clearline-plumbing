# 🚰 ClearLine Plumbing Website

Professional plumbing services website for ClearLine Plumbing, serving Migori County, Kenya.

## 📍 **Business Information**
- **Phone**: 0725 052 612
- **Email**: otienoj603@gmail.com
- **Location**: Migori County, Awendo Constituency
- **Service Areas**: Migori County, Awendo Constituency, Rongo, Uriri, Nyatike, Kuria West

## 🚀 **Deployment Options**

### **Option 1: Vercel (Recommended)**

#### **Step 1: Create GitHub Repository**
1. Go to [github.com](https://github.com)
2. Create a new repository named `clearline-plumbing-website`
3. Upload your website files

#### **Step 2: Deploy to Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with your GitHub account
3. Click "New Project"
4. Import your `clearline-plumbing-website` repository
5. Click "Deploy"

#### **Step 3: Custom Domain (Optional)**
1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., `clearlineplumbing.co.ke`)

### **Option 2: Netlify**

#### **Step 1: Deploy to Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Sign up and click "New site from Git"
3. Connect your GitHub repository
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Click "Deploy site"

### **Option 3: Railway**

#### **Step 1: Deploy to Railway**
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project from GitHub repo
4. Add environment variables if needed
5. Deploy automatically

## 🛠 **Local Development**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn

### **Installation**
```bash
# Clone the repository
git clone <your-repo-url>
cd clearline-plumbing

# Install dependencies
npm install

# Run development server
npm run dev
```

### **Build for Production**
```bash
npm run build
npm start
```

## 📧 **EmailJS Setup**

### **Required Credentials**
- Service ID: `service_xxxxxxxxx`
- Template ID: `template_xxxxxxxxx`
- Public Key: `user_xxxxxxxxx`

### **Setup Instructions**
1. Follow the `EMAILJS_SETUP_GUIDE.md` file
2. Update `src/app/contact/page.tsx` with your credentials
3. Test the contact form

## 🗺 **Google Maps Setup**

### **Required**
- Google Maps API Key

### **Setup Instructions**
1. Get API key from [Google Cloud Console](https://console.cloud.google.com)
2. Update `src/app/contact/page.tsx` with your API key
3. Enable Maps JavaScript API

## 📁 **Project Structure**
```
clearline-plumbing/
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── blog/
│   │   ├── contact/
│   │   ├── emergency/
│   │   ├── faq/
│   │   ├── gallery/
│   │   ├── services/
│   │   ├── testimonials/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Navigation.tsx
│       └── GoogleMap.tsx
├── public/
│   └── images/
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🎨 **Customization**

### **Colors**
Update `tailwind.config.js` to change the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your brand colors */ },
      secondary: { /* secondary colors */ },
      accent: { /* accent colors */ }
    }
  }
}
```

### **Content**
- Update business information in `src/app/layout.tsx`
- Modify services in `src/app/services/page.tsx`
- Add real testimonials in `src/app/testimonials/page.tsx`
- Replace placeholder images in `public/images/`

## 📱 **Features**
- ✅ Responsive design
- ✅ Contact form with EmailJS
- ✅ Google Maps integration
- ✅ Emergency service page
- ✅ Service listings
- ✅ Customer testimonials
- ✅ Blog section
- ✅ FAQ page
- ✅ Gallery
- ✅ SEO optimized

## 🔧 **Technologies Used**
- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Email Service**: EmailJS
- **Maps**: Google Maps API

## 📞 **Support**
For technical support or questions about the website, contact the development team.

## 📄 **License**
This project is created for ClearLine Plumbing business use.

---

**Website**: [Your deployed URL]
**Business**: ClearLine Plumbing
**Location**: Migori County, Kenya
