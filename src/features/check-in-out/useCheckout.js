import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export default function useCheckout() {
  const queryClient = useQueryClient();
  const { mutate: checkout, isPending: isCheckout } = useMutation({
    mutationFn: (bookingId) =>
      updateBooking(bookingId, {
        status: "checked-out",
      }),
    onSuccess: (data) => {
      toast.success(`成功注销房间${data.id}`);
      queryClient.invalidateQueries({ active: true });
    },
    onError: (err) => {
      toast.error(`错误`);
      console.log(err.message);
    },
  });
  return { checkout, isCheckout };
}
