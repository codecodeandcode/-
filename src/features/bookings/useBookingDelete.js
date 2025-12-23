import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export default function useCheckin() {
  const queryClient = useQueryClient();
  const { mutate: bookingDelete, isPending: isDelete } = useMutation({
    mutationFn: (bookingId) => deleteBooking(bookingId),
    onSuccess: () => {
      toast.success(`成功删除预约`);
      queryClient.invalidateQueries({ active: true });
    },
    onError: (err) => {
      toast.error(`错误`);
      console.log(err.message);
    },
  });
  return { bookingDelete, isDelete };
}
