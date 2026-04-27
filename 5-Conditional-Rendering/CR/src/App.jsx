import UserGreeting from "./UserGreeting.jsx"

function App() {


  return (
    <>
    {/* try setting the following line to false/true */}
  <UserGreeting isLoggedIn={false} username="Yousof" />
    </>
  )
}

export default App
