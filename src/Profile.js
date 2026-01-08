import React, { useState } from 'react';
function Profile(){
    const [Name, setName] = useState('second');
    return(
        <div>
            <p>My profile</p>
            <p>Suryansh</p>
            {/* <p>{Name}</p>
            <p>21</p>
            <p>Mandi</p>
            <button onClick={()=>{console.log("btn is clicked");
            setName("third");
            }}>Login</button>
            <button>Register</button> */}
        </div>
    )
}
export default Profile;