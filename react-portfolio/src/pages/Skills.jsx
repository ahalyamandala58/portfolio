import React from "react";
import { Card, Row, Col } from "react-bootstrap";

export default function Skills() {
  const skills = [
    "ReactJS", "Java (J2SE & J2EE)", "Spring Boot", "Oracle SQL/PLSQL",
    "HTML5", "CSS3", "JavaScript (ES6+)", "Bootstrap", "Material UI"
  ];

  return (
    <div>
      <h2 className="mb-4">Technical Skills</h2>
      <Row xs={1} md={3} className="g-4">
        {skills.map((skill, index) => (
          <Col key={index}>
            <Card className="shadow-sm text-center">
              <Card.Body>
                <Card.Title>{skill}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
