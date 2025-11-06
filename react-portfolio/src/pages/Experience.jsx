import React from "react";
import { Card } from "react-bootstrap";

export default function Experience() {
  const experiences = [
    {
      company: "Tata Consultancy Services (TCS)",
      role: "Full Stack Web Developer",
      period: "2021 - Present",
      details: [
        "Developed and maintained healthcare applications like IAW-EM, IAW-DX, and M360.",
        "Migrated projects from AngularJS to ReactJS improving performance and UX.",
        "Integrated Spring Boot APIs with Oracle SQL database."
      ]
    },
    {
      company: "Thrive AI Project",
      role: "Frontend Developer",
      period: "2024",
      details: [
        "Built interactive dashboards and integrated React components with APIs.",
        "Implemented responsive and animated UI using React Bootstrap."
      ]
    }
  ];

  return (
    <div>
      <h2 className="mb-4">Experience</h2>
      {experiences.map((exp, i) => (
        <Card key={i} className="mb-3 shadow-sm">
          <Card.Body>
            <Card.Title>{exp.role} @ {exp.company}</Card.Title>
            <Card.Subtitle className="text-muted">{exp.period}</Card.Subtitle>
            <ul className="mt-2">
              {exp.details.map((d, j) => <li key={j}>{d}</li>)}
            </ul>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}
