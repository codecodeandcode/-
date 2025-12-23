import styled from "styled-components";

import BookingDataBox from "./BookingDataBox";
import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import Tag from "../../ui/Tag";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";
import Spinner from "../../ui/Spinner";

import { useMoveBack } from "../../hooks/useMoveBack";
import useBooking from "./useBooking";
import { useNavigate } from "react-router-dom";
import { HiArrowUpOnSquare, HiTrash } from "react-icons/hi2";
import useCheckout from "../check-in-out/useCheckout";
import useBookingDelete from "../bookings/useBookingDelete";
import Empty from "../../ui/Empty";

const HeadingGroup = styled.div`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

function BookingDetail() {
  const { checkout, isCheckout } = useCheckout();
  const { bookingDetail: booking, isLoading } = useBooking();
  const moveBack = useMoveBack();
  const navigate = useNavigate();
  const { bookingDelete, isDelete } = useBookingDelete();
  if (isLoading) return <Spinner />;
  if (!booking) return <Empty resource={"预定"} />;
  const { status, id: bookingId } = booking;

  const statusToTagName = {
    unconfirmed: "blue",
    "checked-in": "green",
    "checked-out": "silver",
  };

  function handleCheckout(bookingId) {
    checkout(bookingId);
  }

  function handleDelete(bookingId) {
    bookingDelete(bookingId);
    navigate(`/`);
  }

  return (
    <>
      <Row type="horizontal">
        <HeadingGroup>
          <Heading as="h1">预订 #{bookingId}</Heading>
          <Tag type={statusToTagName[status]}>{status.replace("-", " ")}</Tag>
        </HeadingGroup>
        <ButtonText onClick={moveBack}>&larr; 返回</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />

      <ButtonGroup>
        <Button variation="secondary" onClick={moveBack} size="medium">
          返回
        </Button>
        {status === "unconfirmed" && (
          <Button
            variation="primary"
            size="medium"
            onClick={() => {
              navigate(`/checkin/${bookingId}`);
            }}
          >
            登记
          </Button>
        )}{" "}
        {status === "checked-in" && (
          <Button
            variation="primary"
            size="medium"
            disabled={isCheckout}
            icon={<HiArrowUpOnSquare />}
            onClick={() => {
              handleCheckout(bookingId);
            }}
          >
            注销
          </Button>
        )}
        <Button
          variation="danger"
          size="medium"
          icon={<HiTrash />}
          disabled={isDelete}
          onClick={() => {
            handleDelete(bookingId);
          }}
        >
          删除
        </Button>
      </ButtonGroup>
    </>
  );
}

export default BookingDetail;
