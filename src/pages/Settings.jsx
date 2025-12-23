import UpdateSettingsForm from "../features/settings/UpdateSettingsForm";
import Heading from "../ui/Heading";
import Row from "../ui/Row";

function Settings() {
  return (
    <Row type="vertical">
      <Heading as="h1">更新用户设置</Heading>
      <UpdateSettingsForm />
    </Row>
  );
}

export default Settings;
