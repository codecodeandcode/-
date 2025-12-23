import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import FormRow from "../../ui/FormRow";
import useCreateCabin from "./useCreateCabin";
import useEditCabin from "./useEditCabin";

function CreateCabinForm({ cabinToEdit = {}, onCloseModal }) {
  const { createCabin, isCreating } = useCreateCabin();
  const { editCabin, isEditing } = useEditCabin();
  const { id: editId, ...editValue } = cabinToEdit;
  const isEdit = Boolean(editId);
  console.log(cabinToEdit);

  const { register, handleSubmit, reset, getValues, formState } = useForm({
    defaultValues: isEdit ? editValue : {},
  });

  const { errors } = formState;

  const isWorking = isEditing || isCreating;

  function onSubmit(data) {
    const image = typeof data.image === "string" ? data.image : data.image[0];

    if (isEdit)
      editCabin(
        { newCabin: { ...data, image: image }, id: editId },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        }
      );
    else
      createCabin(
        { ...data, image: image },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        }
      );
  }

  function onError(err) {}

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : ""}
    >
      <FormRow error={errors?.name?.message} label={"小屋名字"}>
        <Input
          type="text"
          id="name"
          disabled={isWorking}
          {...register("name", {
            required: "此处不能为空白",
          })}
        ></Input>
      </FormRow>

      <FormRow error={errors?.maxCapacity?.message} label={"最大容积"}>
        <Input
          type="number"
          id="maxCapacity"
          disabled={isWorking}
          {...register("maxCapacity", {
            required: "此处不能为空白",
            min: {
              value: 1,
              message: "容纳人数最起码是1",
            },
          })}
        />
      </FormRow>

      <FormRow error={errors?.regularPrice?.message} label={"日常价格"}>
        <Input
          type="number"
          id="regularPrice"
          disabled={isWorking}
          {...register("regularPrice", {
            required: "此处不能为空白",
            min: {
              value: 1,
              message: "容纳人数最起码是1",
            },
          })}
        />
      </FormRow>

      <FormRow error={errors?.discount?.message} label={"折扣价格"}>
        <Input
          type="number"
          id="discount"
          disabled={isWorking}
          defaultValue={0}
          {...register("discount", {
            required: "此处不能为空白",
            validate: (value) => {
              return (
                Number(value) <= Number(getValues().regularPrice) ||
                "打折价格不能比正常价格大"
              );
            },
          })}
        />
      </FormRow>

      <FormRow error={errors?.description?.message} label={"描述"}>
        <Textarea
          type="number"
          id="description"
          disabled={isWorking}
          defaultValue=""
          {...register("description", {
            required: "此处不能为空白",
          })}
        />
      </FormRow>

      <FormRow label={"小屋图片"}>
        <FileInput
          id="image"
          accept="image/*"
          {...register("image", {
            required: isEdit ? false : "不能为空",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button
          variation="secondary"
          type="reset"
          size="small"
          onClick={() => onCloseModal?.()}
        >
          取消
        </Button>
        <Button
          type="submit"
          variation="primary"
          size="medium"
          disabled={isWorking}
        >
          {isEdit ? "编辑小屋" : "添加小屋"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
