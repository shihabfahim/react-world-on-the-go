import React from 'react';
import './country.css'
const Country = ({country}) => {
    // console.log(country.flags.flags.png);

    const handleVisited= () =>{
        console.log('button clicked');
    }
    return (
        <div className='country'>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big country" : "Small country"}</p>
            <button onClick={handleVisited}>Not visited</button>
        </div>
    );
};

export default Country;