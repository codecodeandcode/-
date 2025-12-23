import Heading from "../ui/Heading";
import SignupForm from "../features/authentication/SignupForm";

function NewUsers() {
  return (
    <>
      <Heading as="h1">新建一个用户</Heading>
      <SignupForm></SignupForm>
    </>
  );
}

export default NewUsers;
