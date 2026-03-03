import React, { useEffect, useState } from 'react'

const Tempapp = () => {

const [city,setCity]= useState(null);
const [search,setSearch] = useState("mumbai");

useEffect (() =>{

 const timer = setTimeout(() => {

   const featchApi = async () =>{
      const api_key="3a320cebbe22d6aed424a8eb759db52d";
      const url =`https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${api_key} `;

      const response = await fetch(url);
      const resJson = await response.json();
      setCity(resJson);
   }    

   if(search){
     featchApi();
   }

 }, 600);   

 return () => clearTimeout(timer);   

}, [search])


  return (
    <>
    <div className='box'>
        <div className='inputData'> 
            <input 
              type='search' 
              className='inputfield' 
              value={search}
              onChange={(event) =>{ 
                setSearch(event.target.value)
              }}
            />

{!city || !city.main ? (
    <p>no data found</p>
):(
    <div>
      <div className='info'>
        <h2 className='location'>
            <i className="fas fa-street-view"></i> {search}
        </h2>

        <h1 className='temp'>
          {city.main.temp}
        </h1>

        <h3 className='tempmin-max'> 
          min: {city.main.temp_min} | max: {city.main.temp_max}
        </h3>
      </div>

      <div className='wave-one'> </div>
      <div className='wave-two'> </div>
      <div className='wave-three'> </div>

    </div>
)
}
    </div>
    </div>
    </>
  )
}

export default Tempapp