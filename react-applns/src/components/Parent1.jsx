import Child1 from "./Child1.jsx"

const Parent = ()=>{
    return(
        <>
       <Child1 
       key1 = {100}
       key2 = {`Hello`}
       key3 = {true}
       key4 = { {frontend : `ReactJS`,backend:`NodeJS`,database:`MongoDB`}}
       key5 = {[1,2,3,4,5]}
       key6 = {[{eid:111,ename:`Emap1`,eimg:`https://reqres.in/img/faces/1-image.jpg`},
                {eid:222,ename:`Emap2`,eimg:`https://reqres.in/img/faces/2-image.jpg`},
                {eid:333,ename:`Emap3`,eimg:`https://reqres.in/img/faces/3-image.jpg`},
                {eid:444,ename:`Emap4`,eimg:`https://reqres.in/img/faces/4-image.jpg`},
                {eid:555,ename:`Emap5`,eimg:`https://reqres.in/img/faces/5-image.jpg`}]}

       ></Child1>
        </>
    )
}
export default Parent;