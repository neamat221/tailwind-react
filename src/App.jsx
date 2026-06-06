import "./App.css";
import Nav from "./component/Nav/Nav";
import PriceCard from "./component/priceCard/PriceCard";
import Result from "./component/result/Result";
import PositiveAndNegativeBarChart from "./component/PositiveAndNegativeBarChart/PositiveAndNegativeBarChart";
import Mark from "./component/mark/Mark";
import OverviewDemo from "./component/OverviewDemo/OverviewDemo";
import Appp from "./component/Appp/Appp";

const markPromise = fetch("/mark.json").then((r) => r.json());

function App() {
  return (
    <>
      <Nav />
      <OverviewDemo />
      <PriceCard />
      <Result />
      <PositiveAndNegativeBarChart />
      <Mark markPromise={markPromise} />
      <Appp />
    </>
  );
}

export default App;
