import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import useSettings from "./useSettings";
import Spinner from "../../ui/Spinner";
import useUpdateSettings from "./useUpdateSettings";

function UpdateSettingsForm() {
  const {
    isPending,
    settings: {
      minBookingLength,
      maxBookLength,
      maxGuestsPerBooking,
      breakfastPrice,
    } = {},
    error,
  } = useSettings();
  const { updateSettings, isUpdating } = useUpdateSettings();

  function handleUpdate(e, name) {
    const { value } = e.target;
    console.log(value);
    if (!value) return;
    updateSettings({ [name]: value });
  }

  if (isPending) return <Spinner />;

  return (
    <Form>
      <FormRow label="最低入住晚数/预定">
        <Input
          type="number"
          id="min-nights"
          defaultValue={minBookingLength}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "minBookingLength")}
        />
      </FormRow>

      <FormRow label="最高入住晚数/预定">
        <Input
          type="number"
          id="max-nights"
          defaultValue={maxBookLength}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "maxBookLength")}
        />
      </FormRow>

      <FormRow label="每次预订最多入住人数/预定">
        <Input
          type="number"
          id="max-guests"
          defaultValue={maxGuestsPerBooking}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "maxGuestsPerBooking")}
        />
      </FormRow>

      <FormRow label="早餐价格">
        <Input
          type="number"
          id="breakfast-price"
          defaultValue={breakfastPrice}
          disabled={isUpdating}
          onBlur={(e) => handleUpdate(e, "breakfastPrice")}
        />
      </FormRow>
    </Form>
  );
}

export default UpdateSettingsForm;
