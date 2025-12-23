import Heading from "../ui/Heading";
import Row from "../ui/Row";
import BookingTable from "../features/bookings/BookingTable";
import BookingTableOperation from "../features/bookings/BookingTableOperations";

function Bookings() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">所有预定</Heading>
        <BookingTableOperation></BookingTableOperation>
      </Row>
      <BookingTable />
    </>
  );
}

export default Bookings;
