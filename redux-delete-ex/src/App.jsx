import api from "./api/api";
import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";

const App = () => {
  const ref1 = useRef();
  const ref2 = useRef();
  const ref3 = useRef();
  const dispatch = useDispatch();

  const delete_ex = () => {
    const id = parseInt(ref1.current.value);

    if (!id) {
      alert("Enter valid userId");
      return;
    }

    dispatch(
      api({
        userId: id,
        title: ref2.current.value,
        body: ref3.current.value,
      })
    );
  };

  const res = useSelector((state) => state.users);

  return (
    <fieldset>
      <legend>Delete_Ex</legend>

      <input type="number" ref={ref1} placeholder="enter userid" />
      <br /><br />

      <input type="text" ref={ref2} placeholder="enter title" />
      <br /><br />

      <input type="text" ref={ref3} placeholder="enter body" />
      <br /><br />

      <button onClick={delete_ex}>DeleteEx</button>
      <br />

      <p>{JSON.stringify(res)}</p>
    </fieldset>
  );
};

export default App;
