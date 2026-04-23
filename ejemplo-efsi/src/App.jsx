import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import UserList from './UserList'

function App() {
  return (
    <div className="App">
      <h1>Ejemplo con Axios y JSONPlaceholder</h1>
      <UserList />
    </div>
  );
}

export default App;
