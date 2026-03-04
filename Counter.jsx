import { useContext, useEffect, useRef, useState } from "react";

import { dataContext } from "./src/Home";
function Counter(){
  const data=useContext(dataContext)
  const [count,setCount]= useState(0);

  const refCount=useRef(0);

  function Inc(){


    refCount.current++
   
   
  }
  useEffect(()=>{
  
  })
  return(
    <>
    <p>{count}</p>
    <p>Arun:{data}</p>
    <button onClick={Inc}> Inc</button>
    <button onClick={()=>Inc(setCount(refCount.current))}>Update</button>
    </>
  )
}
export default Counter;