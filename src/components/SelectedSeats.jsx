import { useSelector } from "react-redux";

export default function SelectedSeats() {
  const { gheDangChon } = useSelector((state) => state.seat);
  const tongTien = gheDangChon.reduce((sum, g) => sum + g.gia, 0);

  return (
    <div className="selectedSeats">
      <h2>Danh sách ghế bạn chọn</h2>
      <ul>
        {gheDangChon.map((ghe) => (
          <li key={ghe.soGhe}>
            Ghế {ghe.soGhe} - {ghe.gia.toLocaleString()} VND
          </li>
        ))}
      </ul>
      <h3>Tổng tiền: {tongTien.toLocaleString()} VND</h3>
    </div>
  );
}
