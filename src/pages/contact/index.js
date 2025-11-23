import React, { useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta } from "../../content_option";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { contactConfig } from "../../content_option";
import emailjs from "emailjs-com";

export const ContactUs = () => {
  const [formData, setFormdata] = useState({
    email: "",
    name: "",
    message: "",
    loading: false,
    show: false,
    alertmessage: "",
    variant: "",
    mailtoLink: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormdata({ ...formData, loading: true });

    // EmailJS configuration - Get these from https://www.emailjs.com/
    const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID || contactConfig.EMAILJS_SERVICE_ID;
    const TEMPLATE_ID_NOTIFICATION = process.env.REACT_APP_EMAILJS_TEMPLATE_ID_NOTIFICATION || contactConfig.EMAILJS_TEMPLATE_ID_NOTIFICATION;
    const TEMPLATE_ID_THANKYOU = process.env.REACT_APP_EMAILJS_TEMPLATE_ID_THANKYOU || contactConfig.EMAILJS_TEMPLATE_ID_THANKYOU;
    const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || contactConfig.EMAILJS_PUBLIC_KEY;

    if (!SERVICE_ID || !TEMPLATE_ID_NOTIFICATION || !TEMPLATE_ID_THANKYOU || !PUBLIC_KEY) {
      setFormdata({
        ...formData,
        loading: false,
        alertmessage: "EmailJS is not configured. Please check EMAILJS_SETUP.md for setup instructions.",
        variant: "warning",
        show: true,
        mailtoLink: "",
      });
      document.getElementsByClassName("co_alert")[0].scrollIntoView();
      return;
    }

    // Initialize EmailJS with public key
    emailjs.init(PUBLIC_KEY);

    try {
      // Send notification email to yourself (prabhakarjha1408@gmail.com)
      const notificationParams = {
        to_email: "prabhakarjha1408@gmail.com", // Your email - hardcoded to ensure it goes to you
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        reply_to: formData.email,
      };

      console.log("📧 Sending notification email to:", notificationParams.to_email);
      console.log("📋 Notification params:", JSON.stringify(notificationParams, null, 2));
      console.log("💬 Customer's message being sent:", formData.message);
      console.log("⚠️ Make sure EmailJS template 'template_47ly25t' has {{message}} in the email body!");

      // Send thank you email to the customer (the email they entered in the form)
      // IMPORTANT: This should ONLY go to the customer, NOT to you!
      const customerEmail = formData.email.trim().toLowerCase();
      const yourEmail = "prabhakarjha1408@gmail.com".toLowerCase();
      
      // Skip thank you email if customer email is same as your email (to avoid duplicate)
      if (customerEmail === yourEmail) {
        console.log("⚠️ Customer email is same as your email. Skipping thank you email to avoid duplicate.");
        console.log("⚠️ Only notification email will be sent to you.");
      } else {
        const thankYouParams = {
          to_email: formData.email.trim(), // Customer's email - MUST be different from your email
          to_name: formData.name,
          from_name: "Prabhakar Jha",
          user_message: formData.message,
        };

        console.log("📧 Sending thank you email to CUSTOMER:", thankYouParams.to_email);
        console.log("📋 Thank you params:", JSON.stringify(thankYouParams, null, 2));
        console.log("⚠️ CRITICAL FIX NEEDED: Your EmailJS template 'template_u9hqdww' has 'To Email' hardcoded!");
        console.log("⚠️ Go to EmailJS dashboard → template_u9hqdww → Change 'To Email' from your email to: {{to_email}}");

      // Send notification email first
      let notificationResult;
      try {
        notificationResult = await emailjs.send(SERVICE_ID, TEMPLATE_ID_NOTIFICATION, notificationParams);
        console.log("✅ Notification email sent to you (prabhakarjha1408@gmail.com):", notificationResult.status, notificationResult.text);
      } catch (notifError) {
        console.error("❌ Error sending notification email:", notifError);
        throw notifError;
      }

      // Send thank you email to customer separately (only if different email)
      let thankYouResult = null;
      if (customerEmail !== yourEmail) {
        try {
          thankYouResult = await emailjs.send(SERVICE_ID, TEMPLATE_ID_THANKYOU, thankYouParams);
          console.log("✅ Thank you email sent to customer (" + formData.email + "):", thankYouResult.status, thankYouResult.text);
          console.log("✅ Email sent successfully! Customer should receive it at:", formData.email);
        } catch (thankYouError) {
          console.error("❌ ERROR sending thank you email to customer:", thankYouError);
          console.error("❌ Error details:", JSON.stringify(thankYouError, null, 2));
          console.error("❌ Customer email that failed:", formData.email);
          console.error("❌ FIX: Go to EmailJS → template_u9hqdww → Change 'To Email' to {{to_email}}");
          // Don't throw - notification was sent successfully
          throw new Error("Failed to send thank you email to customer: " + (thankYouError.text || thankYouError.message));
        }
      }

      // Check if thank you email was actually sent
      if (thankYouResult && thankYouResult.status === 200) {
        setFormdata({
          ...formData,
          email: "",
          name: "",
          message: "",
          loading: false,
          alertmessage: "SUCCESS! Thank you for your message. A confirmation email has been sent to " + formData.email + ". I'll get back to you soon!",
          variant: "success",
          show: true,
          mailtoLink: "",
        });
      } else {
        // If thank you email failed but notification succeeded
        setFormdata({
          ...formData,
          email: "",
          name: "",
          message: "",
          loading: false,
          alertmessage: "Message received! However, there was an issue sending the confirmation email. Please check your EmailJS template configuration.",
          variant: "warning",
          show: true,
          mailtoLink: "",
        });
      }
    } catch (error) {
      console.error("Error sending email:", error);
      
      // Provide mailto fallback
      const subject = encodeURIComponent(`Contact from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      const mailtoLink = `mailto:${contactConfig.YOUR_EMAIL}?subject=${subject}&body=${body}`;
      
      setFormdata({
        ...formData,
        loading: false,
        alertmessage: `Failed to send: ${error.text || error.message}. Click the button below to send via your email client.`,
        variant: "warning",
        show: true,
        mailtoLink: mailtoLink,
      });
      document.getElementsByClassName("co_alert")[0].scrollIntoView();
    }
  };

  const handleChange = (e) => {
    setFormdata({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <HelmetProvider>
      <Container>
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title} | Contact</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Contact Me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="12">
            <Alert
              variant={formData.variant}
              className={`rounded-0 co_alert ${
                formData.show ? "d-block" : "d-none"
              }`}
              onClose={() => setFormdata({ ...formData, show: false })}
              dismissible
            >
              <p className="my-0">{formData.alertmessage}</p>
              {formData.mailtoLink && (
                <a 
                  href={formData.mailtoLink} 
                  className="btn btn-sm btn-primary mt-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Email Client
                </a>
              )}
            </Alert>
          </Col>
          <Col lg="5" className="mb-5">
            <h3 className="color_sec py-4">Get in touch</h3>
            <address>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${contactConfig.YOUR_EMAIL}`}>
                {contactConfig.YOUR_EMAIL}
              </a>
              <br />
              <br />
              {contactConfig.hasOwnProperty("YOUR_FONE") ? (
                <p>
                  <strong>Phone:</strong> {contactConfig.YOUR_FONE}
                </p>
              ) : (
                ""
              )}
            </address>
            <p>{contactConfig.description}</p>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <form onSubmit={handleSubmit} className="contact__form w-100">
              <Row>
                <Col lg="6" className="form-group">
                  <input
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Name"
                    value={formData.name || ""}
                    type="text"
                    required
                    onChange={handleChange}
                  />
                </Col>
                <Col lg="6" className="form-group">
                  <input
                    className="form-control rounded-0"
                    id="email"
                    name="email"
                    placeholder="Email"
                    type="email"
                    value={formData.email || ""}
                    required
                    onChange={handleChange}
                  />
                </Col>
              </Row>
              <textarea
                className="form-control rounded-0"
                id="message"
                name="message"
                placeholder="Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <br />
              <Row>
                <Col lg="12" className="form-group">
                  <button className="btn ac_btn" type="submit">
                    {formData.loading ? "Sending..." : "Send"}
                  </button>
                </Col>
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
      <div className={formData.loading ? "loading-bar" : "d-none"}></div>
    </HelmetProvider>
  );
};
