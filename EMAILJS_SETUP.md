# EmailJS Setup Guide - Send Emails Directly from Frontend

This guide will help you set up EmailJS to send emails directly from your portfolio website using your Gmail account, without needing a backend server.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **Sign Up** and create a free account
3. Verify your email address

## Step 2: Add Gmail Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Select **Gmail** from the list
4. Click **Connect Account**
5. Sign in with your Gmail account: `prabhakarjha1408@gmail.com`
6. Authorize EmailJS to access your Gmail
7. Give it a name (e.g., "Portfolio Gmail")
8. Copy the **Service ID** (you'll need this later)

## Step 3: Create Notification Email Template

This email will be sent to you when someone submits the contact form.

1. Go to **Email Templates** in EmailJS dashboard
2. Click **Create New Template**
3. Name it: "Contact Form Notification"
4. Set the following:
   - **To Email:** `prabhakarjha1408@gmail.com`
   - **From Name:** `{{from_name}}`
   - **Reply To:** `{{reply_to}}`
   - **Subject:** `Contact Form Submission from {{from_name}}`
   - **Content (HTML):**
   ```html
   <h2>New Contact Form Submission</h2>
   <p><strong>Name:</strong> {{from_name}}</p>
   <p><strong>Email:</strong> {{from_email}}</p>
   <p><strong>Message:</strong></p>
   <p>{{message}}</p>
   ```
5. Click **Save**
6. Copy the **Template ID** (you'll need this later)

## Step 4: Create Thank You Email Template

This email will be sent to the person who submitted the form.

1. Click **Create New Template** again
2. Name it: "Thank You Email"
3. Set the following:
   - **To Email:** `{{to_email}}`
   - **To Name:** `{{to_name}}`
   - **From Name:** `Prabhakar Jha`
   - **Subject:** `Thank you for contacting me, {{to_name}}!`
   - **Content (HTML):**
   ```html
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
4. Click **Save**
5. Copy the **Template ID** (you'll need this later)

## Step 5: Get Your Public Key

1. Go to **Account** > **General** in EmailJS dashboard
2. Find **Public Key** section
3. Copy your **Public Key**

## Step 6: Update Configuration

Open `src/content_option.js` and update the `contactConfig` object with your EmailJS credentials:

```javascript
const contactConfig = {
    YOUR_EMAIL: "Prabhakarjha1408@gmail.com",
    YOUR_FONE: "+91 7417963162",
    description: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out to me.",
    EMAILJS_SERVICE_ID: "your_service_id_here",
    EMAILJS_TEMPLATE_ID_NOTIFICATION: "your_notification_template_id_here",
    EMAILJS_TEMPLATE_ID_THANKYOU: "your_thankyou_template_id_here",
    EMAILJS_PUBLIC_KEY: "your_public_key_here",
};
```

Replace:
- `your_service_id_here` with your Service ID from Step 2
- `your_notification_template_id_here` with Template ID from Step 3
- `your_thankyou_template_id_here` with Template ID from Step 4
- `your_public_key_here` with your Public Key from Step 5

## Step 7: Test It!

1. Start your React app: `npm start`
2. Go to the Contact page
3. Fill out and submit the form
4. Check your Gmail inbox - you should receive the notification email
5. Check the sender's email - they should receive the thank you email

## Troubleshooting

### Emails not sending
- Verify all IDs and keys are correct in `content_option.js`
- Check browser console for error messages
- Make sure Gmail service is connected in EmailJS dashboard
- Verify templates are saved correctly

### Thank you email not received
- Check spam folder
- Verify the template ID for thank you email is correct
- Check EmailJS dashboard logs for errors

### "Service not found" error
- Make sure Service ID is correct
- Verify Gmail service is active in EmailJS dashboard

## Benefits

✅ No backend server needed  
✅ Sends emails directly from frontend  
✅ Uses your Gmail account  
✅ Free tier: 200 emails/month  
✅ Both notification and thank you emails work  
✅ Secure - credentials stored on EmailJS, not in your code  

## Free Tier Limits

- 200 emails per month (free)
- Upgrade to paid plans for more emails if needed

