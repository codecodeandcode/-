import Heading from "../ui/Heading";
import Row from "../ui/Row";
import CabinTale from "../features/cabins/CabinTable";
import AddCabin from "../features/cabins/AddCabin";
import CabinTableOperation from "../features/cabins/CabinTableOperation";

function Cabins() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">所有小屋</Heading>
        <CabinTableOperation />
      </Row>
      <Row type="vertical">
        <CabinTale />
        <AddCabin />
      </Row>
    </>
  );
}

export default Cabins;
