
const Child2 = (props)=>{

    return(
        <>
        <h1>{props.num}</h1>
        <h1>{props.str}</h1>
        <h1>{props.flag ? props.num : props.str}</h1>
        <h1>{props.obj.frontend}</h1>
        <h1>{props.list}</h1>
        <h1>{
            props.list1.map((element,index)=>{
                return(<p ky={index}>
                     <p>{element.pid}</p>
                     <p>{element.pname}</p>
                     <p>{element.pcost}</p>
                     </p>)
            })
            }</h1>
        </>
    )
}
export default Child2;