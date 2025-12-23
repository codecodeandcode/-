import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import { useSignup } from "./useSignup";

// Email regex: /\S+@\S+\.\S+/

function SignupForm() {
  const { signup, isPending } = useSignup();
  const { register, formState, getValues, handleSubmit, reset } = useForm();
  const { errors } = formState;

  function onSubmit({ fullName, email, password }) {
    signup({ fullName, email, password }, { onSettled: reset });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="全称" error={errors?.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          disabled={isPending}
          {...register("fullName", { required: "必填" })}
        />
      </FormRow>

      <FormRow label="电子邮箱" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          disabled={isPending}
          {...register("email", {
            required: "必填",

            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "提供一个正确的邮箱地址",
            },
          })}
        />
      </FormRow>

      <FormRow label="密码 (最小8个字符)" error={errors?.password?.message}>
        <Input
          type="password"
          id="password"
          disabled={isPending}
          {...register("password", {
            required: "必填",
            minLength: {
              value: 8,
              message: "密码必须大于8个字符",
            },
          })}
        />
      </FormRow>

      <FormRow label="重复密码" error={errors?.passwordConfirm?.message}>
        <Input
          type="password"
          id="passwordConfirm"
          disabled={isPending}
          {...register("passwordConfirm", {
            required: "必填",
            validate: (value) => value === getValues().password || "密码不匹配",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button
          disabled={isPending}
          variation="secondary"
          size="medium"
          type="reset"
          onClick={reset}
        >
          取消
        </Button>
        <Button disabled={isPending} variation="primary" size="medium">
          新建用户
        </Button>
      </FormRow>
    </Form>
  );
}

export default SignupForm;
