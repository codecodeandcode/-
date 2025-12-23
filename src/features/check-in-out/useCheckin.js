import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function useCheckin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: checkin, isPending: isCheckin } = useMutation({
    mutationFn: (bookingId) =>
      updateBooking(bookingId, {
        status: "checked-in",
        isPaid: true,
      }),
    onSuccess: (data) => {
      toast.success(`成功登记房间${data.id}`);
      queryClient.invalidateQueries({ active: true });
      navigate(`/`);
    },
    onError: (err) => {
      toast.error(`错误`);
      console.log(err.message);
    },
  });
  return { checkin, isCheckin };
}
