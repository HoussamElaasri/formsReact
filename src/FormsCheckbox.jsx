
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

export default function FormsCheckbox() {
  const [value,setvalue] = useState([])

  function run(e){
    e.preventDefault()
    alert(value)
  }

  function check(e){
    if(value.includes(e.target.value)){
      setvalue(value.filter((s)=>s!==e.target.value))
    }
    else(
      setvalue([...value,e.target.value])
    )

  }

  return (
    <Form onSubmit={run}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>maroc</Form.Label>
        <Form.Control type="checkbox" name='nationality' value={"maroc"} onChange={check} />
      </Form.Group>

      
      
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>france</Form.Label>
        <Form.Control type="checkbox" name='nationality' value={"france"} onChange={check}/>
      </Form.Group>

      

      
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>usa</Form.Label>
        <Form.Control type="checkbox" name='nationality' value={"usa"} onChange={check} />
      </Form.Group>

      


      
      <Button variant="primary" type="submit">
        Submit
      </Button>
    </Form>
  )
}
