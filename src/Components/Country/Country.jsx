import React, { use, useState } from 'react';
import SingleCountry from '../SingleCountry/SingleCountry';
import Flags from '../Flags/Flags';
const Country = ({ information }) => {
    const country = use(information);
    const countryData = country.countries;
    const [visitedCountries, setVisitedCountries] = useState([]);
   const handleVisited1 = (country) => {
    //check if the country is already in the visitedCountries array
    const exists=visitedCountries.find(c=>c.cca3.cca3===country.cca3.cca3);
    if(exists){
        //removes the country from the visitedCountries array
        const remaingCountries=visitedCountries.filter(c=>c.cca3.cca3!==country.cca3.cca3);
        setVisitedCountries(remaingCountries);
    }
    else{
        setVisitedCountries([...visitedCountries,country]);
    }

};

    return (
        <> 
         <h1 style={{ paddingLeft: '10px', marginTop: '25px' }}>Total Countries : {countryData.length}</h1>
         <h3 style={{ paddingLeft: '10px', marginTop: '26px' }}>Total Visited Countries No : {visitedCountries.length}</h3>
        <div style={{display:'flex',gap:"10px",alignItems:"center",flexWrap:'wrap',width:'98%',margin:'10px auto'}}>
{
    visitedCountries.map(cntry=><Flags key={cntry.cca3.cca3} country={cntry}></Flags> )
}
        </div>
        
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '15px', margin: '10px auto', width: '90%' }}>
                {
                    countryData.map(cntry => <SingleCountry key={cntry.cca3.cca3} country={cntry} handleVisited1={handleVisited1}></SingleCountry>)
                }
            </div>
        </>
    );
};

export default Country;