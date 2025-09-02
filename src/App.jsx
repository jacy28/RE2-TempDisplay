import React from 'react';
import TemperatureDisplay from "./components/TemperatureDisplay"

const App = () =>{
  return(
    <div>
      <TemperatureDisplay temperature={40} /> 
      <TemperatureDisplay temperature={12} /> 
      <TemperatureDisplay temperature={28} /> 
    </div>
  );
}


export default App;
