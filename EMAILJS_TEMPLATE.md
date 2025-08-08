# 📧 EmailJS Template for ClearLine Plumbing

## Template Setup Instructions

When you create your EmailJS template, use this content:

### Subject Line:
```
New Contact Form Submission - {{from_name}} - ClearLine Plumbing
```

### Email Body:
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

## EmailJS Setup Steps:

1. **Go to EmailJS Dashboard** → Email Templates
2. **Create New Template**
3. **Copy the template above**
4. **Save and note the Template ID**
5. **Update your contact form** with the Template ID

## Contact Form Configuration:

Replace these values in `src/app/contact/page.tsx`:

```javascript
const result = await emailjs.send(
  'YOUR_SERVICE_ID', // Your EmailJS Service ID
  'YOUR_TEMPLATE_ID', // Your EmailJS Template ID
  {
    from_name: formData.name,
    from_email: formData.email,
    from_phone: formData.phone,
    message: formData.message,
    to_name: 'ClearLine Plumbing',
    to_email: 'otienoj603@gmail.com',
  },
  'YOUR_PUBLIC_KEY' // Your EmailJS Public Key
);
```

## Testing:

1. Fill out the contact form on your website
2. Submit the form
3. Check otienoj603@gmail.com for the new email
4. Reply to the customer within 24 hours

---

**Your contact form will now send emails directly to otienoj603@gmail.com!** 🎉 