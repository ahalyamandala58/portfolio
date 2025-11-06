import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import profilePic from "../assets/profilePic.JPG"; // 👈 replace with your image path

export default function Home() {
  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(135deg, #e3f2fd, #f8f9fa)",
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Left Column: Text */}
          <Col md={6} className="text-center text-md-start">
            <h1 className="fw-bold mb-3" style={{ color: "#222" }}>
              Hi, I'm <span style={{ color: "#007bff" }}>Ahalya Mandala</span>
            </h1>
            <h4 className="mb-4" style={{ color: "#555" }}>
              Full Stack Java Developer
            </h4>
            <p style={{ color: "#666" }}>
              I am a passionate and results-driven Full Stack Java Developer with
              around 4 years of experience in designing and developing scalable,
              responsive web applications. I specialize in ReactJS for the
              frontend, Spring Boot for backend services, and Oracle SQL for
              database management. I build intuitive, user-centered solutions
              that enhance productivity and performance.
            </p>
            <Button
              variant="primary"
              className="mt-3"
              href="/projects"
              style={{
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
            >
              View My Work
            </Button>
          </Col>

          {/* Right Column: Image */}
          <Col md={6} className="text-center mt-4 mt-md-0">
            <img
              src={profilePic}
              alt="Profile"
              className="img-fluid shadow-lg"
              style={{
                maxWidth: "300px",
                borderRadius: "50%",
                border: "5px solid #fff",
              }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
