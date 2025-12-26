

// function Home() {
//   return (
//     <>
//       {/* HERO */}
//       <div className="bg-dark text-white text-center p-5">
//         <h1 className="display-4 fade-text">Royal Stay Hotel</h1>
//         <p className="lead fade-text">Luxury | Comfort | Elegance</p>
//         <button className="btn btn-warning btn-lg mt-3">Book Now</button>
//       </div>
    
//       {/* GALLERY */}
//       <div className="container my-5">
//         <h2 className="text-center mb-4 fade-text">Our Gallery</h2>
//         <div className="row g-3">
//           {[
//             "https://images.unsplash.com/photo-1566073771259-6a8506099945",
//             "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1pGqD225y1lGIExtheYrOS3d0yxesjRNbRQ&s",
//             "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
//             "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
//           ].map((img, i) => (
//             <div className="col-6 col-md-3 mb-3 img-zoom" key={i}>
//               <img src={img} className="img-fluid rounded shadow-sm" alt="hotel" />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ROOMS */}
//       <div className="bg-light py-5">
//         <div className="container">
//           <h2 className="text-center mb-4 fade-text">Luxury Rooms</h2>
//           <div className="row g-3">
//             {[
//               "Deluxe Room",
//               "Luxury Suite",
//               "Family Room",
//               "Presidential Suite"
//             ].map((room, i) => (
//               <div className="col-12 col-md-6 col-lg-3 mb-3" key={i}>
//                 <div className="card h-100 shadow-sm card-hover">
//                   <div className="card-body d-flex flex-column">
//                     <h5 className="card-title">{room}</h5>
//                     <p className="card-text flex-grow-1">Modern interior with premium comfort.</p>
//                     <button className="btn btn-dark btn-sm mt-auto">View</button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* FEATURES */}
//       <div className="container my-5 ">
//         <h2 className="text-center mb-4 fade-text">Hotel Features</h2>
//         <div className="row text-center g-3">
//           <div className="col-6 col-md-3 py-2 border rounded shadow-sm">🏊 Pool</div>
//           <div className="col-6 col-md-3 py-2 border rounded shadow-sm">🍽 Restaurant</div>
//           <div className="col-6 col-md-3 py-2 border rounded shadow-sm">💆 Gym</div>
//           <div className="col-6 col-md-3 py-2 border rounded shadow-sm">🛎 24/7 Service</div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Home;
function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <div className="bg-dark text-white text-center p-5">
        <h1 className="display-4 fade-text">Royal Stay Hotel</h1>
        <p className="lead fade-text">Luxury | Comfort | Elegance</p>
        <button className="btn btn-warning btn-lg mt-3">
          Book Your Stay
        </button>
      </div>

      {/* ABOUT SECTION */}
      <div className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="fade-text">Royal Stay</h2>
            <p>
              Royal Stay Hotel offers a perfect blend of luxury, comfort,
              and elegance. Located in the heart of the city, our hotel
              provides premium rooms, world-class service, and modern
              facilities.
            </p>
            <p>
              Whether you are visiting for business or leisure, we ensure
              a memorable and relaxing experience.
            </p>
          </div>
          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
              className="img-fluid rounded shadow"
              alt="hotel"
            />
          </div>
        </div>
      </div>

      {/* GALLERY SECTION */}
      {/* <div className="container my-5">
        <h2 className="text-center mb-4 fade-text">Our Gallery</h2>
        <div className="row g-3">
          {[
            "https://images.unsplash.com/photo-1566073771259-6a8506099945",
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
            "https://images.unsplash.com/photo-1505691938895-1758d7feb511"
          ].map((img, i) => (
            <div className="col-6 col-md-3" key={i}>
              <img
                src={img}
                className="img-fluid rounded shadow-sm img-zoom"
                alt="gallery"
              />
            </div>
          ))}
        </div>
      </div> */}

      {/* ROOMS SECTION */}
      {/* <div className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-4 fade-text">Luxury Rooms</h2>
          <div className="row g-3">
            {[
              "Deluxe Room",
              "Luxury Suite",
              "Family Room",
              "Presidential Suite"
            ].map((room, i) => (
              <div className="col-12 col-md-6 col-lg-3" key={i}>
                <div className="card h-100 shadow-sm card-hover">
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{room}</h5>
                    <p className="card-text flex-grow-1">
                      Spacious room with modern interior, free Wi-Fi,
                      air conditioning, smart TV, minibar, and premium comfort.
                    </p>
                    <button className="btn btn-dark btn-sm mt-auto">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}
      {/* ROOMS SECTION */}
<div className="bg-light py-5">
  <div className="container">
    <h2 className="text-center mb-4 fade-text">Luxury Rooms</h2>
    <div className="row g-4">
      {[
        {
          name: "Deluxe Room",
          img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
          price: "$120 / night",
          guests: "2 Adults",
          size: "35 m²"
        },
        {
          name: "Luxury Suite",
          img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
          price: "$220 / night",
          guests: "3 Adults",
          size: "55 m²"
        },
        {
          name: "Family Room",
          img: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
          price: "$180 / night",
          guests: "4 Adults",
          size: "60 m²"
        },
        {
          name: "Presidential Suite",
          img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
          price: "$350 / night",
          guests: "5 Adults",
          size: "90 m²"
        }
      ].map((room, i) => (
        <div className="col-12 col-md-6 col-lg-3" key={i}>
          <div className="card h-100 shadow-sm card-hover">
            {/* Room Image */}
            <img
              src={room.img}
              className="card-img-top"
              alt={room.name}
              style={{ height: "200px", objectFit: "cover" }}
            />

            {/* Card Body */}
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">{room.name}</h5>
              <p className="card-text mb-2">
                Modern room with free Wi-Fi, AC, smart TV, minibar, and city view.
              </p>

              {/* Room Details */}
              <ul className="list-unstyled small mb-3">
                <li>👥 Guests: {room.guests}</li>
                <li>📐 Size: {room.size}</li>
                <li>⭐ Rating: 4.8</li>
              </ul>

              {/* Price + Button */}
              <div className="mt-auto">
                <p className="fw-bold text-warning">{room.price}</p>
                <button className="btn btn-dark btn-sm w-100">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>


      {/* FEATURES SECTION */}
      <div className="container my-5">
        <h2 className="text-center mb-4 fade-text">Hotel Features</h2>
        <div className="row text-center g-3">
          <div className="col-6 col-md-3 py-3 border rounded shadow-sm">
            🏊 Swimming Pool
          </div>
          <div className="col-6 col-md-3 py-3 border rounded shadow-sm">
            🍽 Restaurant
          </div>
          <div className="col-6 col-md-3 py-3 border rounded shadow-sm">
            💆 Fitness Center
          </div>
          <div className="col-6 col-md-3 py-3 border rounded shadow-sm">
            🛎 24/7 Service
          </div>
        </div>
      </div>

    

      {/* CONTACT / LOCATION */}
      <div className="container my-5 text-center">
        <h2 className="fade-text">Visit Us</h2>
        <p>📍 Downtown City Center, Near Main Plaza</p>
        <p>📞 +1 234 567 890 | ✉ info@royalstayhotel.com</p>
        <button className="btn btn-warning btn-lg">
          Contact Us
        </button>
      </div>
    </>
  );
}

export default Home;
