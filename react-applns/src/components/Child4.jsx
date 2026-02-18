
const Child4 = ({list})=>{
return(
    <>
    {list.map((element,index)=>{
        return(<p key={index}>{element}</p>)
    })}
    </>
)
}
export default Child4;