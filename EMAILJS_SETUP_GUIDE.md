# 📧 EmailJS Setup Guide for ClearLine Plumbing

## 🎯 **Complete Setup Instructions for Your Business**

### **Step 1: Create EmailJS Account**
1. Go to [emailjs.com](https://www.emailjs.com)
2. Click "Sign Up" and create a free account
3. Use your email: **otienoj603@gmail.com**
4. Verify your email address

### **Step 2: Set Up Gmail Service**
1. **Login to EmailJS Dashboard**
2. **Add Email Service:**
   - Click "Email Services" in the left sidebar
   - Click "Add New Service"
   - Choose "Gmail"
   - Click "Connect Account"
   - Sign in with: **otienoj603@gmail.com**
   - Grant necessary permissions
   - Name your service: "ClearLine Plumbing"

### **Step 3: Create Email Template**
1. **Go to Email Templates:**
   - Click "Email Templates" in the left sidebar
   - Click "Create New Template"

2. **Template Name:** "ClearLine Contact Form"

3. **Subject Line:**
   ```
   New Contact Form Submission - {{from_name}} - ClearLine Plumbing
   ```

4. **Email Body (Copy and Paste This):**
   ```html
   Hello,

   You have received a new contact form submission from your ClearLine Plumbing website:

   <b>Customer Information:</b>
   • Name: {{from_name}}
   • Email: {{from_email}}
   • Phone: {{from_phone}}

   <b>Message:</b>
   {{message}}

   <b>Business Details:</b>
   • Service Area: Migori County, Awendo Constituency
   • Contact: 0725 052 612
   • Email: otienoj603@gmail.com

   Please respond to this inquiry within 24 hours to maintain excellent customer service.

   Best regards,
   ClearLine Plumbing Website
   otienoj603@gmail.com
   ```

5. **Save the template** and note the **Template ID**

### **Step 4: Get Your Credentials**
1. **Service ID:** 
   - Go to Email Services
   - Click on "ClearLine Plumbing" service
   - Copy the Service ID (e.g., "service_abc123")

2. **Template ID:** 
   - Go to Email Templates
   - Click on "ClearLine Contact Form" template
   - Copy the Template ID (e.g., "template_xyz789")

3. **Public Key:** 
   - Go to Account → API Keys
   - Copy the Public Key (e.g., "user_def456")

### **Step 5: Update Your Contact Form**
Once you have your credentials, provide them to me and I'll update the contact form for you.

**What I need from you:**
- Service ID: `service_xxxxxxxxx`
- Template ID: `template_xxxxxxxxx`
- Public Key: `user_xxxxxxxxx`

### **Step 6: Test Your Setup**
1. Go to your website: **http://localhost:3001/contact**
2. Fill out the contact form
3. Submit the form
4. Check **otienoj603@gmail.com** for the new email
5. Reply to the customer within 24 hours

## 🚨 **Troubleshooting**

### **Common Issues:**
- **"Service not found"**: Check your Service ID
- **"Template not found"**: Check your Template ID
- **"Invalid API key"**: Check your Public Key
- **No emails received**: Check your Gmail connection

### **Gmail Setup Tips:**
- Ensure 2-factor authentication is enabled on your Gmail
- Use app-specific passwords if needed
- Check spam folder for test emails

## 📞 **Support**

If you encounter issues:
1. Check EmailJS documentation: [emailjs.com/docs](https://www.emailjs.com/docs)
2. Contact EmailJS support
3. Ensure all credentials are correctly copied

## ✅ **Success Checklist**

- [ ] EmailJS account created with otienoj603@gmail.com
- [ ] Gmail service connected
- [ ] Email template created with business details
- [ ] Service ID copied
- [ ] Template ID copied
- [ ] Public Key copied
- [ ] Contact form updated with credentials
- [ ] Test email sent successfully
- [ ] Customer inquiry received in otienoj603@gmail.com

---

**Once you have your EmailJS credentials, I'll update your contact form immediately!** 🎉

**Your contact form will send emails directly to otienoj603@gmail.com with all your business details included.** 