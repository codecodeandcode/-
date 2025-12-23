import SortBy from "../../ui/SortBy";
import Filter from "../../ui/Filter";
import TableOperations from "../../ui/TableOperations";

function BookingTableOperations() {
  return (
    <TableOperations>
      <Filter
        filterFiled="status"
        options={[
          { value: "all", label: "全部" },
          { value: "checked-out", label: "已离开" },
          { value: "checked-in", label: "正在住房" },
          { value: "unconfirmed", label: "未确认" },
        ]}
      />

      <SortBy
        options={[
          { value: "startDate-desc", label: "按日排序 (最近优先)" },
          { value: "startDate-asc", label: "按日排序(最远优先)" },
          {
            value: "totalPrice-desc",
            label: "按金额排序 (降序)",
          },
          { value: "totalPrice-asc", label: "按金额排序 (升序)" },
        ]}
      />
    </TableOperations>
  );
}

export default BookingTableOperations;
