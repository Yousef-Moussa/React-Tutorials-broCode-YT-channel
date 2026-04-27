import profilePic from './assets/cato.png'

function Card(){

    return (
        <div className="card">
            <img className="card_image" src={profilePic} alt="profile picture"></img>
            <h2 className='card_title'>Youssef Ali</h2>
            <p className='card_text'>I study computer science and play roblox</p>
        </div>
    );
}

export default Card