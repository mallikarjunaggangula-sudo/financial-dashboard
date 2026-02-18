import api from "./api/api";
import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";

const App = () => {

  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);
  const dispatch = useDispatch();

  const put_ex = () => {
    dispatch(
      api({
        userId: parseInt(ref1.current.value, 10),
        title: ref2.current.value,
        body: ref3.current.value
      })
    );
  };

  const res = useSelector(state => state.example);

  return (
    <>
      <fieldset>
        <legend>PutEx</legend>

        <input type="number" ref={ref1} placeholder="enter Id" />
        <br /><br />

        <input type="text" ref={ref2} placeholder="enter name" />
        <br /><br />

        <input type="text" ref={ref3} placeholder="enter body" />
        <br /><br />

        <button onClick={put_ex}>PutEx</button>

        <br /><br />
        <p>{JSON.stringify(res)}</p>
      </fieldset>
    </>
  );
};

export default App;
