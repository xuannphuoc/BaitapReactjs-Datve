import SeatList from "./components/SeatList";
import SelectedSeats from "./components/SelectedSeats";
import "./assets/style.css";

export default function App() {
  return (
    <div className="app">
      <div className="row">
        <div className="col-8">
          <SeatList />
        </div>
        <div className="col-4">
          <SelectedSeats />
        </div>
      </div>
    </div>
  );
}
