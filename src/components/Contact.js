import React, { useState } from 'react';
import { FiPhone, FiMail, FiMapPin, FiLinkedin, FiGithub } from 'react-icons/fi';
import emailjs from 'emailjs-com';
import './Contact.css';

const Contact = ({ isDarkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Initialize EmailJS
  React.useEffect(() => {
    emailjs.init('YOUR_EMAILJS_PUBLIC_KEY'); // Replace with your public key
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      const result = await emailjs.send(
        'YOUR_SERVICE_ID', // Replace with your service ID
        'YOUR_TEMPLATE_ID', // Replace with your template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'sachin.prof.dev@gmail.com',
        }
      );

      if (result.status === 200) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (err) {
      setError('Failed to send message. Please try again.');
      console.error('EmailJS error:', err);
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: <FiPhone size={24} />,
      label: 'Phone',
      value: '7983538042',
    },
    {
      icon: <FiMail size={24} />,
      label: 'Email',
      value: 'sachin.prof.dev@gmail.com',
    },
    {
      icon: <FiMapPin size={24} />,
      label: 'Location',
      value: 'Agra, UP 282007, India',
    },
  ];

  return (
    <section id="contact" className={`contact ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="contact-container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <div className="underline"></div>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <p className="contact-intro">
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>

            <div className="info-items">
              {contactInfo.map((info, index) => (
                <div key={index} className="info-item">
                  <div className="info-icon">{info.icon}</div>
                  <div>
                    <p className="info-label">{info.label}</p>
                    <p className="info-value">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="social-links">
              <a href="https://www.linkedin.com/in/sachin-singh-6b1433204/" target="_blank" rel="noopener noreferrer" className="social-link">
                <FiLinkedin size={24} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FiGithub size={24} />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleInputChange}
                className="form-input"
                required
              ></textarea>
            </div>

            {error && <p className="form-error">{error}</p>}
            {submitted && <p className="form-success">✓ Message sent successfully!</p>}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
