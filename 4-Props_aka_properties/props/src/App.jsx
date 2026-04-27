// props are preperties like name, age, isStudent

import Student from './Students.jsx'

function App() {

  return (
    <>
    <Student name= "Yousef" age={22} isStudent={true} />
    <Student name= {123} age="42" isStudent={false} />
    <Student name= "Patrick" age={42} isStudent={false} />
    <Student name= "Patrick" age={42} isStudent={false} />
    <Student name={123} age="hello" isStudent="yes" />
    <Student />
    </>
  )
}

export default App
