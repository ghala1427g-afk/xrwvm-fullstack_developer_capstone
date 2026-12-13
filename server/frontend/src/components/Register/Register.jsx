import React, { useState } from 'react';

export default function Register() {
  const [form, setForm] = useState({username:'', first_name:'', last_name:'', email:'', password:''});
  const [message, setMessage] = useState('');
  const fields = [['username','Username','text'],['first_name','First Name','text'],['last_name','Last Name','text'],['email','Email','email'],['password','Password','password']];
  async function register(event) {
    event.preventDefault();
    try {
      const response = await fetch('/djangoapp/register', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        credentials:'same-origin',
        body:JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok || /error|exist|fail|invalid/i.test(String(data.status || ''))) {
        setMessage(data.message || data.status || 'Registration failed.');
        return;
      }
      setMessage(data.message || 'Registration request completed.');
      if (data.userName || data.username || /success|authenticated/i.test(String(data.status || ''))) window.location.href='/';
    } catch {
      setMessage('Unable to register. Please try again.');
    }
  }
  return (
    <main className="container mt-5">
      <h1>Register</h1>
      <form onSubmit={register}>
        {fields.map(([name,label,type]) => (
          <div className="mb-3" key={name}>
            <label className="form-label" htmlFor={name}>{label}</label>
            <input className="form-control" id={name} name={name} type={type} required value={form[name]} onChange={e=>setForm({...form,[name]:e.target.value})}/>
          </div>
        ))}
        <button className="btn btn-primary" type="submit">Register</button>
      </form>
      <p role="status">{message}</p>
    </main>
  );
}
