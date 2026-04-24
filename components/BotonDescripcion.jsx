"use client"
export default function BotonDescripcion({description}){

    return (


        <button 
        className="bg-black text-white active:bg-yellow-300 rounded-lg"
        onClick={() => 

            console.log(description)
    
        }

        >Ver detalles "ver consola :'^)"</button>
    )
}