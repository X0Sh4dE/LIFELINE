import React from "react";
import Layout from "../components/shared/Layout/Layout";

const About = () => {
  return (
    <Layout>
      <div className="container">
        <div className="d-flex flex-column mt-4">
          <h1>
            About <i className="text-danger">LIFELINE</i>
          </h1>
          <h3>Your Trusted Blood Donation Platform</h3>
          <hr />
          <p>
            <strong>LIFELINE</strong> is a centralized blood bank management system built to streamline blood donation, storage, and distribution across hospitals, donors, and organizations. Our goal is to create a reliable, transparent, and efficient blood supply ecosystem.
          </p>
          <p>
            <strong>Our Mission:</strong> To connect those in need of blood with potential donors and medical institutions seamlessly while maintaining safety, accuracy, and speed.
          </p>
          <p>
            <strong>Core Features:</strong>
            <ul>
              <li>
                <strong>Real-Time Analytics:</strong> Monitor the availability of each blood group instantly to make informed decisions.
              </li>
              <li>
                <strong>Secure Inventory Management:</strong> Hospitals and organizations can log and track blood inflow and outflow in real-time.
              </li>
              <li>
                <strong>Donor Engagement:</strong> Easy sign-up, donation tracking, and analytics for donors when their blood type is in demand.
              </li>
              <li>
                <strong>Transparent Operations:</strong> All users can monitor transactions, histories, and reports, ensuring transparency and accountability.
              </li>
            </ul>
          </p>
          <p>
            We believe that no life should be lost due to the unavailability of blood. With <strong className="text-danger">LIFELINE</strong>, we’re bridging the gap between donors and patients one drop at a time. 🩸
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default About;
