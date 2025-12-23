import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";

export default function useBookings() {
  const quertClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));

  const filterValue = searchParams.get("status");
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", value: filterValue };

  const sortByRaw = searchParams.get("sortBy") || "startDate-desc";
  const [field, direction] = sortByRaw.split("-");
  const sortBy = { field, direction };

  const { isLoading, data: { data: bookings = [], count = 0 } = {} } = useQuery(
    {
      queryKey: ["bookings", filterValue, sortBy, page],
      queryFn: () => getBookings({ filter, sortBy, page }),
    }
  );

  const pageCount = Math.ceil(count / 10);
  if (page < pageCount);
  quertClient.prefetchQuery({
    queryKey: ["bookings", filterValue, sortBy, page + 1],
    queryFn: () => getBookings({ filter, sortBy, page: page + 1 }),
  });

  if (page > 1);
  quertClient.prefetchQuery({
    queryKey: ["bookings", filterValue, sortBy, page - 1],
    queryFn: () => getBookings({ filter, sortBy, page: page - 1 }),
  });

  return { isLoading, bookings, count };
}
