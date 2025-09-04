import { useDispatch, useSelector } from "react-redux";
import { chonGhe } from "../redux/seatSlice";

export default function Seat({ ghe }) {
  const dispatch = useDispatch();
  const { gheDangChon } = useSelector((state) => state.seat);

  const isSelected = gheDangChon.find((g) => g.soGhe === ghe.soGhe);

  let className = "ghe";
  if (ghe.daDat) {
    className = "gheDuocChon";
  } else if (isSelected) {
    className = "gheDangChon";
  }

  return (
    <button
      className={className}
      disabled={ghe.daDat}
      onClick={() => dispatch(chonGhe(ghe))}
    >
      {ghe.soGhe}
    </button>
  );
}
