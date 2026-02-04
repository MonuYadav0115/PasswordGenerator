import { useState, useCallback, useEffect } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [characterAllowed, setCharacterAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789"
    if (characterAllowed) str += "~!@#$%^&*?"

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, characterAllowed])

  useEffect(() => {
    passwordGenerator()
  }, [passwordGenerator])

  const copyPassword = () => {
    navigator.clipboard.writeText(password)
    alert("Password copied!")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-300 via-purple-400 to-pink-200">

  <div className="w-full max-w-xl backdrop-blur-lg bg-white/20 shadow-xl rounded-2xl p-8">

    <h1 className="text-2xl font-bold text-center text-white mb-6">
    Password Generator
    </h1>

    {/* Password Box */}
    <div className="flex rounded-lg overflow-hidden mb-6 bg-amber-100">
      <input
        type="text"
        value={password}
        readOnly
        className="w-full px-4 py-3 text-lg outline-none"
        placeholder="Your password"
      />
      <button
        onClick={copyPassword}
        className="bg-blue-500 hover:bg-blue-400 text-white px-6 text-lg"
      >
        Copy
      </button>
    </div>

    {/* Controls */}
    <div className="flex flex-wrap items-center justify-between gap-4 text-white">

      {/* Length */}
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={5}
          max={35}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="cursor-pointer w-40"
        />
        <span className="font-medium">
          Length: {length}
        </span>
      </div>

      {/* Numbers */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={numberAllowed}
          onChange={() => setNumberAllowed(prev => !prev)}
          className="scale-125"
        />
        <label>Numbers</label>
      </div>

      {/* Characters */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={characterAllowed}
          onChange={() => setCharacterAllowed(prev => !prev)}
          className="scale-125"
        />
        <label>Characters</label>
      </div>

    </div>

  </div>
</div>

      

  )
}

export default App
