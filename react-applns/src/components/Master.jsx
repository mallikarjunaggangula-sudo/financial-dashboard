import { BrowserRouter,Link,Route,Routes } from "react-router-dom";
import Laptops from "./Laptops";
import Mobiles from "./Mobiles";
import Watches from "./Watches";
import { de } from "zod/locales";

const Master = ()=>{
    
     return(
        <>
         <BrowserRouter>
           <Link to="/laptops" style={{marginRight:200}}>Laptops</Link>
            <Link to="/mobiles" style={{marginRight:200}}>Mobiles</Link>
             <Link to="/watches" style={{marginRight:200}}>Watches</Link>


             <Routes>
                <Route path="/laptops" element={<Laptops />}></Route>
                 <Route path="/mobiles" element={<Mobiles />}></Route>
                  <Route path="/watches" element={<Watches />}></Route>
             </Routes>
         </BrowserRouter>
        </>
     )
}
export default Master;