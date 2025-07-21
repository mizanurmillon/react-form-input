import { useState } from 'react'
import Skills from './Skills'

function App() {
  // const [name, setName] = useState('')
  // const [email, setEmail] = useState('')
  // const [password, setPassword] = useState('')
  const [gender, setGender] = useState('Female')
  const [car, setCar] = useState('saab')
  return (
    <div>
      <h1>Get Input Field Value</h1>
      {/* <form action="#"> */}
        {/* <input type="text" value={name} placeholder='Enter Your Name' name='name' onChange={(e) => setName(e.target.value)}  />
        <br /> <br />
        <input type="email" value={email} placeholder='Enter Your Email' name='email' onChange={(e) => setEmail(e.target.value)} />
        <br /> <br />
        <input type="password" value={password} placeholder='Enter Your Password' name='password' onChange={(e) => setPassword(e.target.value)} />
        <br /> <br />
        <button type='submit'>Submit</button>

        <button onClick={() => { setName(''); setEmail(''); setPassword('') }}>Reset</button>

        <br />
        <h2>{name}</h2>
        <h2>{email}</h2>
        <h2>{password}</h2> */}
      {/* </form> */}

      <Skills />

      <hr />

      <h2>Handle Radio and Dropdown</h2>
      <h4>Select Gender</h4>
      <input type="radio" id="male" name="gender" value={"Male"} onChange={(event) => setGender(event.target.value)} checked={gender=="Male"} />
      <label htmlFor="male">Male</label>
      <input type="radio" id="female" name="gender" value={"Female"} onChange={(event) => setGender(event.target.value)} checked={gender=="Female"}/>
      <label htmlFor="female">Female</label>
      <input type="radio" id="other" name="gender" value={"Other"} onChange={(event) => setGender(event.target.value)} checked={gender=="Other"} />
      <label htmlFor="other">Other</label>

      <h2>Selected Gender: {gender}</h2>

      <hr />
      <h2>Handle Dropdown</h2>
      <h4>Select Car</h4>
      <select name="cars" id="cars" defaultValue={car} onChange={(event) => setCar(event.target.value)}>
        <option value="volvo">Volvo</option>
        <option value="saab">Saab</option>
        <option value="mercedes">Mercedes</option>
        <option value="audi">Audi</option>
      </select>

      <h4>Selected Car: {car}</h4>
    </div>
  )
}

export default App
