import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import CreateCabinForm from "./CreateCabinForm";

export default function AddCabin() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="cabin-form">
          <Button variation="primary" size="medium">
            添加小屋
          </Button>
        </Modal.Open>
        <Modal.Window name="cabin-form">
          <CreateCabinForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}

/*export default function AddCabin() {
  const [showForm, setShowForm] = useState(false);
  return (
    <div>
      <Button
        onClick={() => setShowForm(!showForm)}
        variation={"primary"}
        size={"medium"}
      >
        添加小屋
      </Button>
      {showForm && (
        <Modal onClose={() => setShowForm(!showForm)}>
          <CreateCabinForm onCloseModal={() => setShowForm(!showForm)} />
        </Modal>
      )}
    </div>
  );
}
*/
