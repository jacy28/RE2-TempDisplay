import React from "react";

const TemperatureDisplay = ({temperature}) => {
    let message="";

    if (temperature>30){
        message="Hot";
    }
    else if(temperature<15){
        message="Cold";
    }else{
        message="Normal";
    }

    const style = {
    padding: "20px",
    margin: "20px auto",
    borderRadius: "12px",
    textAlign: "center",
    width: "200px",
    fontFamily: "Arial, sans-serif",
    fontSize: "20px",
    backgroundColor:
      temperature > 30
        ? "#ffcccc"
        : temperature < 15
        ? "#cce5ff"
        : "#e6ffe6",
    color: "#333",
    fontWeight: "bold",
  };

    return (
    <div style={style}>
      <p>{`Temperature: ${temperature}°C`}</p>
      <p>{message}</p>
    </div>
  );
};

export default TemperatureDisplay;
