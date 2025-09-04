import Seat from "./Seat";
import { useSelector } from "react-redux";

export default function SeatList() {
  const { danhSachGhe } = useSelector((state) => state.seat);

  return (
    <div className="bookingMovie container">
      <h2 className="text-center text-warning">Đặt vé xem phim</h2>
      <div className="screen text-center">Màn hình</div>

      {danhSachGhe.map((hang, idx) => (
        <div key={idx} className="row">
          <span className="firstChar">{hang.hang}</span>
          {hang.danhSachGhe.map((ghe) =>
            hang.hang === "" ? (
              <button key={ghe.soGhe} className="rowNumber">
                {ghe.soGhe}
              </button>
            ) : (
              <Seat key={ghe.soGhe} ghe={ghe} />
            )
          )}
        </div>
      ))}
    </div>
  );
}
