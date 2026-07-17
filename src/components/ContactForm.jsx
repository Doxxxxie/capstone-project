import { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    city: '',
    phone: '',
    message: '',
    contact_method: '',
    source: [],
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      source: checked
        ? [...prev.source, value]
        : prev.source.filter((item) => item !== value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (
      !formData.full_name ||
      !formData.email ||
      !formData.city ||
      !formData.phone ||
      !formData.message ||
      !formData.contact_method
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      const res = await fetch('https://whitebricks.com/tsacademy.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Submission failed. Please try again.');

      setSubmitted(true);
      setFormData({
        full_name: '',
        email: '',
        city: '',
        phone: '',
        message: '',
        contact_method: '',
        source: [],
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section id="frame-152" aria-label="form-heading">
      <div className="form-container">
        <h2 id="form-heading">Have Questions About Planetary Science?</h2>
        <p className="subtitle">
          Interested in learning more about space, astronomy, or how
          planetary data is collected and analyzed?
          <br />
          Reach out and we'll get back to you.
        </p>

        {submitted && (
          <p className="success-message">
            Thanks for reaching out! We'll get back to you soon.
          </p>
        )}
        {error && <p className="error-message">{error}</p>}

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">
              Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="full_name"
              placeholder="e.g., John Smith"
              value={formData.full_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="hello@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="city">
              City <span className="required">*</span>
            </label>
            <select
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select your city</option>
              <option value="lagos">Lagos</option>
              <option value="london">London</option>
              <option value="new-york">New York</option>
              <option value="tokyo">Tokyo</option>
              <option value="sydney">Sydney</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="phone">
              Phone Number <span className="required">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="+1 234 567 8900"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group message-group">
            <label htmlFor="message">
              Message <span className="required">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              maxLength="100"
              placeholder="What would you like to know about planetary science?"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <small>{formData.message.length}/100 characters</small>
          </div>

          <div className="contact-fieldsets">
            <fieldset>
              <legend className="group-title">
                How should we contact you? <span className="required">*</span>
              </legend>
              <div className="options">
                <label>
                  <input
                    type="radio"
                    name="contact_method"
                    value="phone"
                    checked={formData.contact_method === 'phone'}
                    onChange={handleChange}
                    required
                  />
                  Phone
                </label>
                <label>
                  <input
                    type="radio"
                    name="contact_method"
                    value="email"
                    checked={formData.contact_method === 'email'}
                    onChange={handleChange}
                  />
                  Email
                </label>
                <label>
                  <input
                    type="radio"
                    name="contact_method"
                    value="both"
                    checked={formData.contact_method === 'both'}
                    onChange={handleChange}
                  />
                  Both
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend className="group-title">How did you hear about us?</legend>
              <div className="options">
                <label>
                  <input
                    type="checkbox"
                    name="source"
                    value="friend"
                    checked={formData.source.includes('friend')}
                    onChange={handleCheckboxChange}
                  />
                  Friend
                </label>
                <label>
                  <input
                    type="checkbox"
                    name="source"
                    value="academy"
                    checked={formData.source.includes('academy')}
                    onChange={handleCheckboxChange}
                  />
                  Ts Academy
                </label>
                <label>
                  <input
                    type="checkbox"
                    name="source"
                    value="others"
                    checked={formData.source.includes('others')}
                    onChange={handleCheckboxChange}
                  />
                  Others
                </label>
              </div>
            </fieldset>
          </div>

          <div className="full-width">
            <button type="submit" className="submit-btn" aria-label="Submit your question">
              Submit →
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;