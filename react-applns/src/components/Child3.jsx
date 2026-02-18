
const Child3 = ({str,num,flag,obj,list,list1})=>{
    return(

        <>
        <h1>{str}</h1>
        <h1>{num}</h1>
        <h1>{
         flag ? str : num
        }</h1>
        <h1>{obj.frontend}</h1>
        <h1>{list}</h1>
        <h1>
            {
                list1.map((element,index)=>{
                    return(<p key={index}>
                        <p>{element.pid}</p>
                        <p>{element.pname}</p>
                        <p>{element.pcost}</p>
                    </p>)
                })
            }
        </h1>
        </>
    )

}
export default Child3;