// Destroctory, significa estructurar los componentes
// interface Props{
//     body: string;

import { CardBody } from "./CarBody";

// }
function Card(){
    // const{ body }= props;
   
    return(
      <div  className="card"
        style={{
            width: "350px",
        }}
    >

    <div className="card-body">
        {<CardBody title={"Hola Mundo"} text={"Estamos dentro de card"}/>}
        {/* como llamar la funcion */}
    </div>
        
      </div>

    );
}

export default Card;
