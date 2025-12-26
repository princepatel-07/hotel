function Contact() {
  return (
    <div className="container my-5">
      <h1 className="fade-text mb-4">Contact Us</h1>
      <p>
        We'd love to hear from you! Reach out to us through email, phone, or the form below. 
        Our team will get back to you as soon as possible.
      </p>
      <p>
        <strong>Email:</strong> royalstay@gmail.com <br />
        <strong>Phone:</strong> +1 234 567 890 <br />
        <strong>Address:</strong> Royal Stay, Near SG Highway, Ahmedabad, Gujarat, India
      </p>

      <div className="row mt-5">
        <div className="col-md-6">
          <h3>Send Us a Message</h3>
          <form className="row g-3 mt-3">
            <div className="col-md-6">
              <input className="form-control" placeholder="Name" />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="Email" />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="Phone" />
            </div>
            <div className="col-md-6">
              <input className="form-control" placeholder="Subject" />
            </div>
            <div className="col-12">
              <textarea className="form-control" rows="5" placeholder="Message"></textarea>
            </div>
            <div className="col-12">
              <button type="submit" className="btn btn-dark">Send Message</button>
            </div>
          </form>
        </div>

        <div className="col-md-6">
          <h3>Our Location</h3>
          <p>Find us in Ahmedabad, Gujarat:</p>
          <div className="map-responsive" style={{ overflow: 'hidden', paddingBottom: '56.25%', position: 'relative', height: 0 }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.733720852348!2d72.57136231453927!3d23.02250598494512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84d8f0f4b6e5%3A0x3b71c8c9a0bbd1a6!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, position: 'absolute', top: 0, left: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ahmedabad Map"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
