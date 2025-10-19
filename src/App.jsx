import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("")
  const passwordRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%/^&*_"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)

  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordClipboard = useCallback(() => {
    passwordRef.current?.select()
    // passwordRef.current?.setSelectionRange(0, 5) // optional
    window.navigator.clipboard.writeText(password)

    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 2000)

  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <div>
      <h2>Strong Password</h2>
      <div className="main">
        <input className='pass'
          type="text"
          value={password}
          placeholder='Password'
          readOnly
          ref={passwordRef} />

        <button onClick={copyPasswordClipboard} >copy</button>

        <input
          type='range'
          min={6}
          max={100}
          value={length}
          onChange={(e) => { setLength(e.target.value) }} />Length
        <label >{length}</label>

        <input
          type="checkbox"
          defaultChecked={numberAllowed}
          id='numberInput'
          onChange={() => {
            setNumberAllowed((prev) => !prev);
          }}
        />
        <label >Numbers</label>

        <input
          type="checkbox"
          defaultChecked={charAllowed}
          id='charAllowed'
          onChange={() => {
            setCharAllowed((prev) => !prev);
          }}
        />

        <label >Charactor</label>
      </div>
      {copied && <p style={{ color: "green", fontSize: "14px" }}>✅ Copied!</p>}
    </div>
  )
}
export default App