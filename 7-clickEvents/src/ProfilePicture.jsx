function ProfilePicture(){

    const imageUrl = './src/assets/cato.png';

    const handleClick = (e)=> e.target.style.display = "none";
    

    return(<img onClick= {(e)=> handleClick(e)} src={imageUrl} className="myImage"></img>)

}

export default ProfilePicture