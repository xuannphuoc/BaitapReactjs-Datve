import { createSlice } from "@reduxjs/toolkit";
import data from "../data/danhSachGhe.json";

const seatSlice = createSlice({
  name: "seat",
  initialState: {
    danhSachGhe: data,
    gheDangChon: [],
  },
  reducers: {
    chonGhe: (state, action) => {
      const ghe = action.payload;
      const index = state.gheDangChon.findIndex((g) => g.soGhe === ghe.soGhe);
      if (index !== -1) {
        state.gheDangChon.splice(index, 1);
      } else {
        state.gheDangChon.push(ghe);
      }
    },
  },
});

export const { chonGhe } = seatSlice.actions;
export default seatSlice.reducer;
