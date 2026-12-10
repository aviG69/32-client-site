import { useState } from "react";
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';
import './Apply.css';

const initialForm = {
  fullName: "",
  classLevel: "",
  studentPhone: "",
  parentPhone: "",
  subjectInterest: "",
  message: "",
};

export default function Apply() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const [heroRef, heroVisible] = useScrollAnimation({ triggerOnce: true });
  const [heroContentRef, heroContentVisible] = useScrollAnimation({ delay: 150, triggerOnce: true });
  const [formRef, formVisible] = useScrollAnimation({ triggerOnce: true });
  const [benefitsRef, benefitsVisible] = useScrollAnimation({ triggerOnce: true });
  const [benefitsContainerRef, benefitItemsVisible] = useStaggeredAnimation(4, { staggerDelay: 100, triggerOnce: true });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, e.target.value);
  };

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "fullName":
        if (!value.trim()) error = "Full name is required";
        else if (value.trim().length < 2) error = "Name must be at least 2 characters";
        break;
      case "classLevel":
        if (!value) error = "Please select a class";
        break;
      case "studentPhone":
        if (!value.trim()) error = "Student phone is required";
        else if (!/^[6-9]\d{9}$/.test(value.replace(/\D/g, ''))) error = "Enter a valid 10-digit Indian mobile number";
        break;
      case "parentPhone":
        if (!value.trim()) error = "Parent phone is required";
        else if (!/^[6-9]\d{9}$/.test(value.replace(/\D/g, ''))) error = "Enter a valid 10-digit Indian mobile number";
        break;
      case "subjectInterest":
        if (!value) error = "Please select a subject";
        break;
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
    return !error;
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;
    Object.keys(initialForm).forEach((key) => {
      const fieldValid = validateField(key, form[key]);
      if (!fieldValid) isValid = false;
    });
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(Object.keys(initialForm).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    
    if (!validateForm()) return;

    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setForm(initialForm);
        setTouched({});
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    return digits;
  };

  const handlePhoneChange = (e) => {
    const { name, value } = e.target;
    const formatted = formatPhone(value);
    setForm((prev) => ({ ...prev, [name]: formatted }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="page-wrapper">
      {/* HERO */}
      <section 
        ref={heroRef} 
        className={`apply-hero ${heroVisible ? 'is-visible' : ''}`}
        aria-labelledby="apply-hero-title"
      >
        <div className="container">
          <div 
            ref={heroContentRef} 
            className={`hero-content ${heroContentVisible ? 'is-visible' : ''}`}
          >
            <span className="hero-badge reveal">Admissions Open</span>
            <h1 id="apply-hero-title" className="hero-title reveal">
              Apply to <br />
              <span className="hero-highlight">Sharda Tutorial</span>
            </h1>
            <p className="hero-subtitle reveal">
              Fill out the application form and we'll contact you within 24 hours 
              to discuss the best batch for your child.
            </p>
          </div>
        </div>
        <div className="hero-bg" aria-hidden="true">
          <div className="bg-gradient"></div>
        </div>
      </section>

      {/* MAIN FORM */}
      <section 
        ref={formRef} 
        className={`apply-form-section section ${formVisible ? 'is-visible' : ''}`}
        aria-labelledby="form-title"
      >
        <div className="container">
          <div className="apply-layout">
            {/* Form Card */}
            <div className="form-card reveal">
              <header className="form-header">
                <h2 id="form-title" className="form-title">Application Form</h2>
                <p className="form-subtitle">All fields marked with * are required</p>
              </header>

              {status === "success" && (
                <div className="success-message" role="alert">
                  <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <div>
                    <h3>Application Submitted Successfully!</h3>
                    <p>We'll contact you within 24 hours to confirm your batch and schedule.</p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="error-message" role="alert">
                  <svg className="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                  </svg>
                  <div>
                    <h3>Something Went Wrong</h3>
                    <p>Please try again or contact us directly at +91 98765 43210</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="apply-form" noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName" className="input-label">
                      Full Name <span className="required" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Student's full name"
                      className={`input-field ${touched.fullName && errors.fullName ? 'error' : ''}`}
                      required
                      autoComplete="name"
                      disabled={loading}
                    />
                    {touched.fullName && errors.fullName && (
                      <span className="input-error" role="alert">{errors.fullName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="classLevel" className="input-label">
                      Class <span className="required" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="classLevel"
                      name="classLevel"
                      value={form.classLevel}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`input-field ${touched.classLevel && errors.classLevel ? 'error' : ''}`}
                      required
                      disabled={loading}
                    >
                      <option value="">Select Class</option>
                      <option value="9">Class 9</option>
                      <option value="10">Class 10</option>
                      <option value="11">Class 11 (Science/Commerce)</option>
                      <option value="12">Class 12 (Science/Commerce)</option>
                    </select>
                    {touched.classLevel && errors.classLevel && (
                      <span className="input-error" role="alert">{errors.classLevel}</span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="studentPhone" className="input-label">
                      Student Phone <span className="required" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="tel"
                      id="studentPhone"
                      name="studentPhone"
                      value={form.studentPhone}
                      onChange={handlePhoneChange}
                      onBlur={handleBlur}
                      placeholder="10-digit mobile number"
                      className={`input-field ${touched.studentPhone && errors.studentPhone ? 'error' : ''}`}
                      required
                      autoComplete="tel"
                      disabled={loading}
                      maxLength={10}
                    />
                    {touched.studentPhone && errors.studentPhone && (
                      <span className="input-error" role="alert">{errors.studentPhone}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="parentPhone" className="input-label">
                      Parent Phone <span className="required" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="tel"
                      id="parentPhone"
                      name="parentPhone"
                      value={form.parentPhone}
                      onChange={handlePhoneChange}
                      onBlur={handleBlur}
                      placeholder="10-digit mobile number"
                      className={`input-field ${touched.parentPhone && errors.parentPhone ? 'error' : ''}`}
                      required
                      autoComplete="tel"
                      disabled={loading}
                      maxLength={10}
                    />
                    {touched.parentPhone && errors.parentPhone && (
                      <span className="input-error" role="alert">{errors.parentPhone}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subjectInterest" className="input-label">
                    Subject Interest <span className="required" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="subjectInterest"
                    name="subjectInterest"
                    value={form.subjectInterest}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`input-field ${touched.subjectInterest && errors.subjectInterest ? 'error' : ''}`}
                    required
                    disabled={loading}
                  >
                    <option value="">Select Subject</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Science">Science</option>
                    <option value="Social Science">Social Science</option>
                    <option value="English">English</option>
                    <option value="All Subjects">All Subjects</option>
                    <option value="Physics">Physics (Class 11-12)</option>
                    <option value="Chemistry">Chemistry (Class 11-12)</option>
                    <option value="Biology">Biology (Class 11-12)</option>
                    <option value="Accountancy">Accountancy (Class 11-12)</option>
                    <option value="Business Studies">Business Studies (Class 11-12)</option>
                    <option value="Economics">Economics (Class 11-12)</option>
                  </select>
                  {touched.subjectInterest && errors.subjectInterest && (
                    <span className="input-error" role="alert">{errors.subjectInterest}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="input-label">
                    Optional Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Any additional information... (preferred timings, specific concerns, etc.)"
                    rows={4}
                    className="input-field"
                    disabled={loading}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg btn-full"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <svg className="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                        <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    'Submit Application'
                  )}
                </button>
              </form>
            </div>

            {/* Benefits Sidebar */}
            <aside 
              ref={benefitsRef} 
              className={`benefits-sidebar ${benefitsVisible ? 'is-visible' : ''}`}
              aria-labelledby="benefits-title"
            >
              <div 
                ref={benefitsContainerRef}
                className="benefits-list"
              >
                <h2 id="benefits-title" className="benefits-title reveal">Why Choose Us?</h2>
                
                <div className={`benefit-item reveal ${benefitItemsVisible.has(0) ? 'is-visible' : ''}`}>
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3>Small Batches</h3>
                    <p>Maximum 15 students for personalized attention</p>
                  </div>
                </div>

                <div className={`benefit-item reveal ${benefitItemsVisible.has(1) ? 'is-visible' : ''}`}>
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3>Expert Faculty</h3>
                    <p>15+ years experience with proven CBSE results</p>
                  </div>
                </div>

                <div className={`benefit-item reveal ${benefitItemsVisible.has(2) ? 'is-visible' : ''}`}>
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3>Regular Tests</h3>
                    <p>Weekly assessments & monthly progress reports</p>
                  </div>
                </div>

                <div className={`benefit-item reveal ${benefitItemsVisible.has(3) ? 'is-visible' : ''}`}>
                  <div className="benefit-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                    </svg>
                  </div>
                  <div className="benefit-content">
                    <h3>Parent Updates</h3>
                    <p>Monthly meetings & detailed progress tracking</p>
                  </div>
                </div>
              </div>

              <div className="contact-info reveal">
                <h3>Questions?</h3>
                <p>Contact us directly</p>
                <div className="contact-links">
                  <a href="tel:+919876543210">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>+91 98765 43210</span>
                  </a>
                  <a href="mailto:info@shardatutorial.com">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span>info@shardatutorial.com</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}