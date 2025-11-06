import React from "react";
import { Card, Row, Col } from "react-bootstrap";

export default function Projects() {
  const projects = [
    {
      title: "Integrated Auditing Workbench – Diagnosis (IAW-DX)",
      desc: `IAW-DX is an internal auditing and data processing platform developed for a leading U.S. healthcare provider.
It manages and audits encounter data for Medicaid and Medicare members across 8 U.S. regions. The platform supports
schema creation, data migration, post-processing, and auditor review, enabling assessment of upside/downside risk in
claims to ensure compliance and accuracy in healthcare reimbursements.`,
      roles: [
        "Migrated application from AngularJS to ReactJS, enhancing performance and maintainability.",
        "Developed and enhanced UI screens for modules like Audit, Save, and Reports.",
        "Integrated RESTful APIs using Java Spring Boot for secure data exchange.",
        "Resolved UI and integration issues reported during client audits.",
        "Worked on enhancements based on evolving client requirements.",
        "Managed deployments using Jenkins pipeline as part of the CI/CD process.",
        "Used GitHub for version control and collaborative development."
      ]
    },
    {
      title: "Integrated Auditing Workbench – Evaluation Management (IAW-EM)",
      desc: `IAW-EM is a healthcare platform designed to streamline Evaluation & Management (E&M) workflows for both
inpatient and outpatient medical encounters. It supports providers, auditors, and healthcare staff in capturing,
auditing, and validating encounter data with accuracy and compliance. Key features include interactive dashboards,
dynamic reporting, and real-time encounter tracking.`,
      roles: [
        "Developed and maintained dynamic UI screens using AngularJS; migrated core modules to ReactJS for improved performance.",
        "Integrated RESTful APIs to fetch, filter, and render encounter data across multiple modules.",
        "Built reusable UI components using Bootstrap, ensuring responsiveness.",
        "Contributed to modules such as canned messages, procedure/order updates, and combined reports.",
        "Supported backend integration using Java Spring Boot.",
        "Implemented server-side pagination to optimize performance for large data reports."
      ]
    },
    {
      title: "Portfolio Website",
      desc: "A personal portfolio website built with React and Bootstrap to showcase projects, skills, and achievements."
    }
  ];

  return (
    <div>
      <h2 className="mb-4">Projects</h2>
      <Row xs={1} md={1} className="g-4">
        {projects.map((project, i) => (
          <Col key={i}>
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>{project.title}</Card.Title>
                <Card.Text>{project.desc}</Card.Text>
                {project.roles && (
                  <>
                    <h6 className="mt-3">Roles and Responsibilities:</h6>
                    <ul>
                      {project.roles.map((role, index) => (
                        <li key={index}>{role}</li>
                      ))}
                    </ul>
                  </>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
