import './header.css'

function Header(){
  const name = "future labs"
  return <h1 className='title'>Welcome to {name}</h1>
}

function App() {

  return (
  <>
  < Header/>
  <h1>Hello from react</h1>
  </>
  )
}

export default App
