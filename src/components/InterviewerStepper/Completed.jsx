import React from "react";
import { PRIMARY_COLOR } from "../../constant";
import CompleteImg from "../../assets/images/completeImg.png";
const Completed = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
           height: "30vh",
          width: "30vw",
          borderRadius: "20px",
          display: "flex",
          flexDirection: "row",
          alignItems:"center"
        }}
      >
        <div style={{
            width:"30vw",
            height:"30vh",
            display:"flex",
            alignItems:"center",
             borderRadius:"20px",
            justifyContent:"center"
        }}>
            <h1 style={{
                width:"15vw",
                display:"flex",
                 textAlign:"center",
                 fontSize:"20px",
                 color:PRIMARY_COLOR,
                 fontWeight:"bold"
            }}>You have sucessfully completed your all assessment</h1>
        </div>
        <div >
            <img style={{
                height:"30vh",
                width:"30vw",
                borderRadius:"20px",
                objectFit:"cover"
            }} src={CompleteImg} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Completed;
