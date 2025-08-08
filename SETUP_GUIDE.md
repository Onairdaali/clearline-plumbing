# 🚀 Setup Guide: EmailJS & Google Maps Integration

## 📧 EmailJS Setup (Contact Form)

### Step 1: Create EmailJS Account
1. Go to [emailjs.com](https://www.emailjs.com)
2. Click "Sign Up" and create a free account
3. Verify your email address

### Step 2: Set Up Email Service
1. **Login to EmailJS Dashboard**
2. **Add Email Service:**
   - Click "Email Services" in the left sidebar
   - Click "Add New Service"
   - Choose your email provider (Gmail, Outlook, etc.)
   - Follow the authentication steps
   - Name your service (e.g., "ClearLine Plumbing")

### Step 3: Create Email Template
1. **Go to Email Templates:**
   - Click "Email Templates" in the left sidebar
   - Click "Create New Template"

2. **Set up the template:**
   ```html
   Subject: New Contact Form Submission - {{from_name}}

   Hello,

   You have received a new contact form submission:

   Name: {{from_name}}
   Email: {{from_email}}
   Phone: {{from_phone}}
   Message: {{message}}

   Please respond to this inquiry within 24 hours.

   Best regards,
   ClearLine Plumbing Website
   ```

3. **Save the template** and note the **Template ID**

### Step 4: Get Your Credentials
1. **Service ID:** Found in Email Services (e.g., "service_abc123")
2. **Template ID:** Found in Email Templates (e.g., "template_xyz789")
3. **Public Key:** Found in Account → API Keys (e.g., "user_def456")

### Step 5: Update Your Contact Form
Open `src/app/contact/page.tsx` and replace the placeholder values:

```javascript
const result = await emailjs.send(
  'YOUR_SERVICE_ID', // Replace with your actual Service ID
  'YOUR_TEMPLATE_ID', // Replace with your actual Template ID
  {
    from_name: formData.name,
    from_email: formData.email,
    from_phone: formData.phone,
    message: formData.message,
    to_name: 'ClearLine Plumbing',
  },
  'YOUR_PUBLIC_KEY' // Replace with your actual Public Key
);
```

## 🗺️ Google Maps Setup

### Step 1: Get Google Maps API Key
1. **Go to Google Cloud Console:**
   - Visit [console.cloud.google.com](https://console.cloud.google.com/)
   - Sign in with your Google account

2. **Create a New Project:**
   - Click the project dropdown at the top
   - Click "New Project"
   - Name it "ClearLine Plumbing Website"
   - Click "Create"

3. **Enable Maps JavaScript API:**
   - Go to "APIs & Services" → "Library"
   - Search for "Maps JavaScript API"
   - Click on it and click "Enable"

4. **Create API Key:**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy the API key (it will look like: `AIzaSyC...`)

5. **Restrict the API Key (Recommended):**
   - Click on the API key you just created
   - Under "Application restrictions" select "HTTP referrers"
   - Add your domain: `localhost:3001/*` (for development)
   - Under "API restrictions" select "Restrict key"
   - Select "Maps JavaScript API"
   - Click "Save"

### Step 2: Update Contact Page
Open `src/app/contact/page.tsx` and replace the API key:

```jsx
<GoogleMap 
  apiKey="YOUR_API_KEY" // Replace with your actual API key
  lat={40.7128} // Replace with your business latitude
  lng={-74.0060} // Replace with your business longitude
  title="ClearLine Plumbing"
/>
```

### Step 3: Find Your Business Coordinates
1. Go to [Google Maps](https://maps.google.com)
2. Search for your business address
3. Right-click on the location and select "What's here?"
4. Copy the coordinates (latitude and longitude)

## 🔧 Testing Your Setup

### Test EmailJS
1. Go to your contact page: `http://localhost:3001/contact`
2. Fill out the contact form
3. Submit the form
4. Check your email for the new message

### Test Google Maps
1. Go to your contact page: `http://localhost:3001/contact`
2. Scroll down to the "Find Us" section
3. You should see an interactive map with your business location

## 🚨 Troubleshooting

### EmailJS Issues
- **"Service not found"**: Check your Service ID
- **"Template not found"**: Check your Template ID
- **"Invalid API key"**: Check your Public Key
- **No emails received**: Check your email service connection

### Google Maps Issues
- **"Invalid API key"**: Check your API key and restrictions
- **Map not loading**: Ensure Maps JavaScript API is enabled
- **Wrong location**: Update the lat/lng coordinates

## 📞 Support

If you encounter issues:
1. Check the EmailJS documentation: [emailjs.com/docs](https://www.emailjs.com/docs)
2. Check the Google Maps documentation: [developers.google.com/maps](https://developers.google.com/maps)
3. Review the console for error messages
4. Ensure all credentials are correctly copied

## ✅ Success Checklist

- [ ] EmailJS account created
- [ ] Email service connected
- [ ] Email template created
- [ ] Contact form updated with credentials
- [ ] Google Maps API key obtained
- [ ] Maps API enabled in Google Cloud Console
- [ ] Contact page updated with API key
- [ ] Business coordinates updated
- [ ] Contact form sends emails successfully
- [ ] Google Maps displays correctly

---

**Your website is now ready with professional email functionality and interactive maps!** 🎉 