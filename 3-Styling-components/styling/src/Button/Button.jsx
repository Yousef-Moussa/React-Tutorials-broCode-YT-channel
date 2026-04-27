// there are three ways that you can link 
// styling to an object or a component like a button

// 1.External (index.css)
// 2.Modules (button.module.css)
// 3.Inline (the javascript object)

// each 1,2,3 are perfect for every usecase. 
// External is good for small projects, 
// modules are good for big projects cause of the naming conventions. 
// Inline lacks code readability.



import styles from './button.module.css';

function Button(){

    // javascript object
    const styles = {
        backgroundColor: "hsl(200, 100%, 50%)",
        color: "white",
        borderRadius: "20px 20px",
        padding: "none",
        border: "none",
        cursor: "pointer",
    }


    return(
    // replace the line below with the following if you want to use the module <button className={styles.button}>Click me</button>
    <button style={styles}>Click me</button>

)

}

export default Button