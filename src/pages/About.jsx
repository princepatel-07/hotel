function About() {
  return (
    <div className="container my-5">

      {/* Heading */}
      <div className="text-center mb-5 animate__animated animate__fadeInDown">
        <h2 className="fw-bold">About Royal Stay</h2>
        <p className="text-muted">
          Luxury hospitality crafted for unforgettable experiences
        </p>
      </div>

      {/* Intro Section */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6 mb-4 mb-md-0 animate__animated animate__fadeInLeft">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
            className="img-fluid rounded shadow"
            alt="Royal Stay Hotel"
          />
        </div>

        <div className="col-md-6 animate__animated animate__fadeInRight">
          <h4 className="fw-semibold">A Legacy of Excellence</h4>
          <p className="text-secondary">
            Royal Stay Hotel is a world-class luxury destination offering
            elegant rooms, fine dining, and exceptional hospitality.
            For over 15 years, we have delivered premium comfort and
            personalized service to guests from around the globe.
          </p>
          <p className="text-secondary">
            Every detail of our hotel is thoughtfully designed to create
            a relaxing and memorable stay, whether you’re visiting for
            business or leisure.
          </p>
        </div>
      </div>

      {/* Mission / Vision / Values Cards */}
      <div className="row text-center mb-5">
        {[
          {
            title: "Our Mission",
            icon: "🏨",
            text: "To provide exceptional hospitality experiences through comfort, elegance, and personalized service."
          },
          {
            title: "Our Vision",
            icon: "🌍",
            text: "To be a globally recognized luxury hotel brand known for excellence, trust, and innovation."
          },
          {
            title: "Our Values",
            icon: "⭐",
            text: "Comfort, safety, integrity, and guest satisfaction are at the heart of everything we do."
          }
        ].map((item, idx) => (
          <div key={idx} className="col-md-4 mb-4 animate__animated animate__zoomIn" style={{animationDelay: `${idx*0.2}s`}}>
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-bold">{item.icon} {item.title}</h5>
                <p className="card-text text-secondary small">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Why Choose Us + Photos */}
      <div className="row mb-5">
        <div className="col-md-6 order-md-2 mb-4 mb-md-0 animate__animated animate__fadeInRight">
          <div className="row g-3">
            {[
            
              "https://images.unsplash.com/photo-1566073771259-6a8506099945",
             
            ].map((img, idx) => (
              <div key={idx} className="col-12 mb-3">
                <div className="card shadow-sm border-0">
                  <img src={img} className="card-img-top rounded" alt={`gallery-${idx}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-md-6 order-md-1 animate__animated animate__fadeInLeft">
          <h4 className="fw-semibold mb-4">Why Choose Royal Stay?</h4>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">✔ Spacious luxury rooms & suites</li>
            <li className="list-group-item">✔ Fine dining & premium services</li>
            <li className="list-group-item">✔ Professional & friendly staff</li>
            <li className="list-group-item">✔ Prime location & secure stay</li>
          </ul>
        </div>
      </div>

    </div>
  );
}

export default About;


