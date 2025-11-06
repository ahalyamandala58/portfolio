import React from "react";
import { Card } from "react-bootstrap";

export default function Education() {
  return (
    <div className="p-4">
      <h2 className="mb-4">Education</h2>

      <Card className="mb-3">
        <Card.Body>
          <Card.Title>B.Tech in Information Technology</Card.Title>
          <Card.Subtitle className="text-muted">2017 - 2020</Card.Subtitle>
          <Card.Text>JNTUH College of Engineering, Jagtial</Card.Text>
        </Card.Body>
      </Card>

      <Card className="mb-3">
        <Card.Body>
          <Card.Title>Diploma in Computer Engineering</Card.Title>
          <Card.Subtitle className="text-muted">2014 - 2017</Card.Subtitle>
          <Card.Text>
            Dr. B.R. Ambedkar GMR Polytechnic for Women, Karimnagar
          </Card.Text>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <Card.Title>Secondary School</Card.Title>
          <Card.Subtitle className="text-muted">2013 - 2014</Card.Subtitle>
          <Card.Text>Geetanjali High School</Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
}
