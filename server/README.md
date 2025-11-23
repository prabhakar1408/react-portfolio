# Portfolio Backend Server

This is the backend server for handling contact form submissions via Gmail.

## Setup Instructions

### 1. Install Dependencies

Navigate to the server directory and install the required packages:

```bash
cd server
npm install
```

### 2. Configure Gmail

**IMPORTANT:** You need to use a Gmail App Password, not your regular Gmail password.

#### Steps to Generate Gmail App Password:

1. Go to your Google Account settings: https://myaccount.google.com/
2. Click on **Security** in the left sidebar
3. Enable **2-Step Verification** if not already enabled (required for App Passwords)
4. Under "2-Step Verification", click on **App passwords**
5. Select:
   - App: **Mail**
   - Device: **Other (Custom name)** - enter "Portfolio"
6. Click **Generate**
7. Copy the 16-character password (it will look like: `abcd efgh ijkl mnop`)

### 3. Create .env File

Create a `.env` file in the `react-portfolio-master` directory (root of the project) with the following content:

```env
GMAIL_USER=your-email@gmail.com
GMAIL_PASSWORD=your-16-character-app-password
PORT=5000
```

**Example:**
```env
GMAIL_USER=Prabhakarjha1408@gmail.com
GMAIL_PASSWORD=abcd efgh ijkl mnop
```

**Note:** Remove spaces from the app password when pasting it in the .env file.

### 4. Start the Server

From the server directory:

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The server will run on `http://localhost:5000` by default.

### 5. Update Frontend API URL (if needed)

If your backend is running on a different URL, create a `.env` file in the `react-portfolio-master` directory (root) with:

```env
REACT_APP_API_URL=http://localhost:5000
```

For production, update this to your deployed backend URL.

## API Endpoints

### POST /api/contact

Send a contact form submission via email.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'm interested in your services."
}
```

**Success Response:**
```json
{
  "success": true,
  "message": "Thank you for your message! I will get back to you soon."
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Failed to send message. Please try again later."
}
```

### GET /api/health

Health check endpoint to verify the server is running.

## Troubleshooting

1. **"Invalid login" error**: Make sure you're using an App Password, not your regular Gmail password
2. **"Less secure app access" error**: Enable 2-Step Verification and use App Passwords
3. **CORS errors**: Make sure the frontend URL is allowed in the CORS configuration
4. **Connection refused**: Ensure the server is running on the correct port

## Security Notes

- Never commit the `.env` file to version control
- The `.env` file is already added to `.gitignore`
- Use App Passwords instead of your main Gmail password
- Consider using environment variables in production hosting platforms

