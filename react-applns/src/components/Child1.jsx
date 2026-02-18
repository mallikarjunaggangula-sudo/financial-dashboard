import "./Child1.css" 
const Child1 = (props)=>{
    
    return(
    <>
     <h1>{props.key1}</h1>
     <h1>{props.key2}</h1>
     <h1>{props.key3 ? "true" : "false"}</h1>
     <h1>{ props.key4.frontend}</h1>
     <h1>{props.key4.backend}</h1>
     <h1>{props.key4.database}</h1>
     <h1>{props.key5.map((element,index)=>{
        return(<p key={index}>{element}</p>)
     })}</h1>

     <div className="parent">
        {props.key6.map((element,index)=>{
            return(
                <div className="child" key={index}>
                    <p>{element.eid}</p>
                    <p>{element.ename}</p>
                     <img src={element.eimg} alt="EImg"  className="img"></img>
                </div>
            )
        })}
     </div>
    </>

    )
}
export default Child1;