# Fix EmailJS Templates - Email Routing Issue

## Problem
- You're receiving both emails
- Customer is NOT receiving thank you email

## Solution: Check Your EmailJS Templates

The issue is likely in your EmailJS template configuration. Follow these steps:

### Step 1: Check Notification Template (template_47ly25t)

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com/admin)
2. Go to **Email Templates**
3. Open template: `template_47ly25t` (Notification)
4. **IMPORTANT**: In the template settings, make sure:
   - **To Email** field is set to: `{{to_email}}` (NOT a hardcoded email)
   - The template should use the parameter `to_email` which we pass as `"prabhakarjha1408@gmail.com"`

**Template Settings Should Look Like:**
```
To Email: {{to_email}}
From Name: {{from_name}}
Reply To: {{reply_to}}
Subject: Contact Form Submission from {{from_name}}
```

**Template Content:**
```
<h2>New Contact Form Submission</h2>
<p><strong>Name:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
```

### Step 2: Check Thank You Template (template_u9hqdww)

1. Go to **Email Templates**
2. Open template: `template_u9hqdww` (Thank You)
3. **CRITICAL**: Make sure:
   - **To Email** field is set to: `{{to_email}}` (NOT your email, NOT hardcoded)
   - This MUST use the `to_email` parameter which contains the customer's email

**Template Settings Should Look Like:**
```
To Email: {{to_email}}  ← THIS IS THE KEY! Must be {{to_email}}
To Name: {{to_name}}
From Name: {{from_name}}
Subject: Thank you for contacting me, {{to_name}}!
```

**Template Content:**
```
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #333;">Thank You for Reaching Out!</h2>
  <p>Dear {{to_name}},</p>
  <p>Thank you for taking the time to contact me through my portfolio website. I have received your message and will get back to you as soon as possible.</p>
  <p>Your message:</p>
  <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #007bff; margin: 20px 0;">
    <p style="margin: 0;">{{user_message}}</p>
  </div>
  <p>I appreciate your interest and look forward to connecting with you soon!</p>
  <p>Best regards,<br><strong>Prabhakar Jha</strong></p>
  <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
  <p style="color: #666; font-size: 12px;">This is an automated response. Please do not reply to this email.</p>
</div>
```

## Common Mistakes to Avoid

❌ **WRONG**: Setting "To Email" to a hardcoded email like `prabhakarjha1408@gmail.com` in BOTH templates
✅ **CORRECT**: Using `{{to_email}}` parameter in both templates

❌ **WRONG**: Thank You template sending to your email instead of customer's email
✅ **CORRECT**: Thank You template must use `{{to_email}}` which contains the customer's email

## How It Works

1. **Notification Email** (template_47ly25t):
   - We pass `to_email: "prabhakarjha1408@gmail.com"` → Goes to YOU
   
2. **Thank You Email** (template_u9hqdww):
   - We pass `to_email: formData.email` (customer's email) → Goes to CUSTOMER

## Test After Fixing

1. Submit the contact form with a test email
2. Check your inbox (prabhakarjha1408@gmail.com) - you should receive notification
3. Check the test email inbox - customer should receive thank you email
4. Check browser console (F12) for logs showing where emails were sent

## Still Not Working?

If customer still doesn't receive email:
1. Check spam folder
2. Verify the email address entered in the form is correct
3. Check EmailJS dashboard logs for errors
4. Make sure both templates are saved correctly

