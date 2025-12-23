import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";
import FormRow from "../../ui/FormRow";

function CreateCabinForm() {
  const quertClient = useQueryClient();
  const { register, handleSubmit, reset, getValues, formState } = useForm();
  const { errors } = formState;
  const { mutate, isPending } = useMutation({
    mutationFn: createCabin,
    onSuccess: () => {
      toast.success("创建成功");
      quertClient.invalidateQueries({
        queryKey: ["cabin"],
      });
      reset();
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  function onSubmit(data) {
    console.log(data);
    mutate({ ...data, image: data.image[0] });
  }

  function onError(err) {}

  return (
    <Form onSubmit={handleSubmit(onSubmit, onError)}>
      <FormRow error={errors?.name?.message} lable={"小屋名字"}>
        <Input
          type="text"
          id="name"
          disabled={isPending}
          {...register("name", {
            required: "此处不能为空白",
          })}
        ></Input>
      </FormRow>

      <FormRow error={errors?.maxCapacity?.message} lable={"最大容积"}>
        <Input
          type="number"
          id="maxCapacity"
          disabled={isPending}
          {...register("maxCapacity", {
            required: "此处不能为空白",
            min: {
              value: 1,
              message: "容纳人数最起码是1",
            },
          })}
        />
      </FormRow>

      <FormRow error={errors?.regularPrice?.message} lable={"日常价格"}>
        <Input
          type="number"
          id="regularPrice"
          disabled={isPending}
          {...register("regularPrice", {
            required: "此处不能为空白",
            min: {
              value: 1,
              message: "容纳人数最起码是1",
            },
          })}
        />
      </FormRow>

      <FormRow error={errors?.discount?.message} lable={"折扣价格"}>
        <Input
          type="number"
          id="discount"
          disabled={isPending}
          defaultValue={0}
          {...register("discount", {
            required: "此处不能为空白",
            validate: (value) => {
              return (
                Number(value) <= Number(getValues().regularPrice) ||
                "打折价格不能比正常价格小"
              );
            },
          })}
        />
      </FormRow>

      <FormRow error={errors?.description?.message} lable={"描述"}>
        <Textarea
          type="number"
          id="description"
          disabled={isPending}
          defaultValue=""
          {...register("description", {
            required: "此处不能为空白",
          })}
        />
      </FormRow>

      <FormRow lable={"小屋图片"}>
        <FileInput
          id="image"
          accept="image/*"
          {...register("image", {
            required: "不能为空",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset" size="small">
          取消
        </Button>
        <Button
          type="submit"
          variation="primary"
          size="medium"
          disabled={isPending}
        >
          编辑小屋
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
