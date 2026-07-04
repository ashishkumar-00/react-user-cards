import React from 'react'

function Card(props) {
  return (
    
  <div className="card-container flex flex-wrap m-10 ">
       <div
  className="card h-59 w-59 rounded-lg shadow-md p-4 flex flex-col items-center justify-center gap-4"
  style={{ backgroundColor: props.bgColor }}
>
            <img src={props.image} alt="Card Image" className="h-24 w-24 object-cover rounded-full" />
            <h1 className="text-lg font-bold">{props.name}</h1>
            <button className="bg-blue-500  hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                Click Me
            </button>
        </div>
    </div>
  )
}

export default Card