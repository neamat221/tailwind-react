import "./App.css";
import DaiUi from "./component/DaiUi/DaiUi";
import Nav from "./component/Nav/Nav";

function App() {
  return (
    <>
      {/* <h1 className="text-3xl font-bold underline">Get started</h1> */}
      <Nav></Nav>
      <DaiUi></DaiUi>
    </>
  );
}

export default App;
