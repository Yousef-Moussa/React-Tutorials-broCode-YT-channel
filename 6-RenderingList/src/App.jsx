// there was prop typing to default in the tutorial but it is outdated
import List from './List.jsx'

function App() {

const fruits = []; //doesn't appear because of line 22

const vegetables = [{id: 6, name: "carrot", calories: 10},
    {id:7, name: "cucumber", calories: 20},
    {id: 8, name: "shallot", calories: 30},
    {id: 9,name: "lettuce", calories: 40},
    {id: 10, name: "brocolli", calories: 50}];

const university = [{id: 6, name: "Taylor's", calories: 10},
    {id:7, name: "MMU", calories: 20},
    {id: 8, name: "Monash", calories: 30},
    {id: 9,name: "Riot", calories: 40},
    {id: 10, name: "UWE", calories: 50}];

  return (
    <>

    {fruits.length>0 && <List items={fruits} category="Fruits"></List>}
    {vegetables.length>0 && <List items={vegetables} category="Vegetables"></List>}
    {university.length>0 && <List items={university} category="University"></List>}
    </>
  )
}

export default App
