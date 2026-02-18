import { useEffect } from "react";
import api1 from "./api/api1";
import { useDispatch, useSelector } from "react-redux";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(api1());
  }, [dispatch]); 

  const res = useSelector((state) => state.users);

  return (
    <>
      <p>{JSON.stringify(res)}</p>
    </>
  );
};

export default App;
