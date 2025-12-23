import { HiOutlineBriefcase, HiOutlineChartBar } from "react-icons/hi";
import Stat from "./Stat";
import { HiOutlineBanknotes, HiOutlineCalendarDays } from "react-icons/hi2";
import { formatCurrency } from "../../utils/helpers";

export default function Status({
  bookings,
  confirmedStays,
  numDays,
  cabinCount,
}) {
  const numBookings = bookings.length;

  const sales = bookings.reduce((acc, cur) => acc + cur.totalPrice, 0);

  const checkins = confirmedStays.length;

  const occupation = `${Math.round(
    (confirmedStays.reduce((acc, cur) => acc + cur.numNights, 0) /
      (numDays * cabinCount)) *
      100
  )}%`;

  return (
    <>
      <Stat
        title={"预定"}
        icon={<HiOutlineBriefcase />}
        value={numBookings}
        color={"blue"}
      ></Stat>
      <Stat
        title={"已卖出"}
        icon={<HiOutlineBanknotes />}
        value={formatCurrency(sales)}
        color={"green"}
      ></Stat>
      <Stat
        title={"已登记"}
        icon={<HiOutlineCalendarDays />}
        value={checkins}
        color={"indigo"}
      ></Stat>
      <Stat
        title={"住房率"}
        icon={<HiOutlineChartBar />}
        value={occupation}
        color={"yellow"}
      ></Stat>
    </>
  );
}
