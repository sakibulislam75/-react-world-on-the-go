import React from 'react';
const Flags = ({country}) => {
    return (
        <div>
            <img src={country.flags.flags.png} alt={`${country.name.common} flag`} style={{height:'100px',width:'250px'}}/>
            <p style={{textAlign:"center"}}>{country.name.common}</p>
        </div>
    );
};

export default Flags;