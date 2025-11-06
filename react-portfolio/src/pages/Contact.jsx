import React from "react";
import { Form, Button } from "react-bootstrap";

export default function Contact() {
  return (
    <div className="mx-auto" style={{ maxWidth: "600px" }}>
      <h2 className="mb-4">Contact Me</h2>
      <Form>
        <Form.Group className="mb-3" controlId="name">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" placeholder="Enter your name" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Enter your email" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="message">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={3} placeholder="Type your message" />
        </Form.Group>

        <Button variant="primary" type="submit">Send Message</Button>
      </Form>
    </div>
  );
}
