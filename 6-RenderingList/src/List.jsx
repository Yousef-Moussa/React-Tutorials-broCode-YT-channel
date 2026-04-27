function List(props){

const category = props.category;
 
const itemList = props.items;

const listitems = itemList.map(item =>  <li key={item.id}>
                          <b>{item.name}:</b> &nbsp; 
                          {item.calories}</li>);




return(<>

<h3 className="category">{category}</h3>
<ul className="listedItems">{listitems}</ul>

        </>);

// //non autonomous way of doing it.

// const fruits = [{id: 1, name: "apple", calories: 95},
//      {id:2, name: "orange", calories: 55},
//      {id: 3, name: "banana", calories: 42},
//      {id: 4,name: "coconut", calories: 120},
//      {id: 5, name: "elephant", calories: 14}];

// fruits.sort((a,b) => a.name.localeCompare(b.name)); // alphapitcal 
// fruits.sort((a,b)=> a.calories - b.calories) //numerical

// const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
 
// const listItems = lowCalFruits.map(lowCalFruit =>  <li key={lowCalFruit.id}>
//                                         <b>{lowCalFruit.name}:</b> &nbsp; 
//                                         {lowCalFruit.calories}</li>);

// // fruits.sort();

// return(<ul>{listItems}</ul>); // ordered list vs ul
}

export default List