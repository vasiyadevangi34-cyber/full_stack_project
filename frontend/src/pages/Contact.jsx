import { useState } from "react";
import Alert from "../components/Alert.jsx";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate({ name, email, message }) {
  const e = {};
  if (!name.trim()) e.name = "Enter your name.";
  else if (name.trim().length < 2) e.name = "Your name must have at least 2 characters.";
  if (!email.trim()) e.email = "Enter your email address.";
  else if (!EMAIL_RE.test(email.trim())) e.email = "Enter a valid email address, like name@example.com.";
  if (!message.trim()) e.message = "Write a message.";
  else if (message.trim().length < 10) e.message = "Your message must have at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSuccess(`Thanks, ${values.name.trim()}. Your message has been sent.`);
    setValues({ name: "", email: "", message: "" });
  };

  return (
    <section className="page narrow">
      <h1>Contact us</h1>
      <p className="lead">Questions or feedback? Send us a message.</p>
      <Alert type="success" onClose={() => setSuccess("")}>{success}</Alert>

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={values.name} onChange={handleChange} aria-invalid={!!errors.name} />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={values.email} onChange={handleChange} aria-invalid={!!errors.email} />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" value={values.message} onChange={handleChange} aria-invalid={!!errors.message} />
          {errors.message && <p className="field-error">{errors.message}</p>}
        </div>
        <button className="btn" type="submit">Send message</button>
      </form>
    </section>
  );
}
