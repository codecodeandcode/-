import TableOperation from "../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";

export default function CabinTableOperation() {
  return (
    <TableOperation>
      <Filter
        filterFiled={"discount"}
        options={[
          { value: "all", label: "所有" },
          { value: "no-discount", label: "未打折" },
          { value: "with-discount", label: "打折" },
        ]}
      ></Filter>
      <SortBy
        options={[
          { value: "name-asc", label: "按名字排序(A-Z)" },
          { value: "name-desc", label: "按名字排序(Z-A)" },
          { value: "regularPrice-asc", label: "价格升序" },
          { value: "regularPrice-desc", label: "价格降序" },
          { value: "maxCapacity-asc", label: "最大可容人数(升序)" },
          { value: "regularPrice-desc", label: "最大可容人数(降序)" },
        ]}
      />
    </TableOperation>
  );
}
