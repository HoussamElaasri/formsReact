import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function FormsRadio() {

  const [value , setValue] = useState("")
  function run(e){
    e.preventDefault()
    alert(value)
  }

  return (
    <Form onSubmit={run}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>maroc</Form.Label>
        <Form.Control type="radio" name='nationality' value={"maroc"} onChange={e=>setValue(e.target.value)}/>
      </Form.Group>

      
      
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>france</Form.Label>
        <Form.Control type="radio" name='nationality' value={"france"} onChange={e=>setValue(e.target.value)}/>
      </Form.Group>

      

      
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>usa</Form.Label>
        <Form.Control type="radio" name='nationality' value={"usa"} onChange={e=>setValue(e.target.value)}/>
      </Form.Group>

      


      
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
  )
}
