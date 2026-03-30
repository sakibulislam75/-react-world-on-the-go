import React, {  useState } from 'react';
import './SingleCountry.css';
const SingleCountry = ({ country ,handleVisited1}) => {
    const[visited,setVisited]=useState(false);
    const handleVisited=()=>{
       //basic toggle
       /*
        if(visited){//if already visited then make it not visited
            setVisited(false);
        }
        else{//if not visited then make it visited
            setVisited(true);
        }
       */
         //toggle using not operator
            // setVisited(!visited);

        //toggle using ternary operator
        setVisited(visited?false:true);
        handleVisited1(country);
            
    }
    return (
        <div className={`card ${visited && 'visited-country'}`}>
            <img src={country.flags.flags.png} alt="" />
            <h2>Name : {country.name.common}</h2>
            <p>Capital : {country.capital.capital}</p>
            <p>Population : {country.population.population}</p>
            <p>Area :{country.area.area} [ {country.area.area>14862 ? 'Large Country' : ' Small Country'} ]</p>
            <button style={{width:'100px',padding:'3px',borderRadius:"4px"}} onClick={handleVisited}>
                {visited ? <span style={{color:'green'}}>Visited</span> : <span style={{color:'red'}}>Not Visited</span>}
            </button>
        </div>
    );
};

export default SingleCountry;