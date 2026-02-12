import axios from "axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
const CreateTask = () => {
  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm();

  async function todoCreateHandler(task) {
    task.isCompleted = false;

    await axios.post("http://localhost:3000/api/notes", task);
    toast.success("note created");
    reset();
  }

  return (
    <form
      className="w-[60%] flex flex-col gap-2  items-start"
      onSubmit={handleSubmit(todoCreateHandler)}
    >
      <h1 className="text-7xl font-thin mb-5">
        Set <span className="text-orange-600"> Reminder</span> for task
      </h1>
      <input placeholder="Title"
        {...register("title", { required: "title cannot be empty" })}
        className="p-3 text-xl outline-none border-b  w-[50%] rounded"
        type="text"
      />
      {errors && errors.title && errors.title.message && (
        <small className="text-[1.2rem] font-thin text-red-400">
          {errors.title.message}
        </small>
      )}
      <button className=" p-2 w-[25%] bg-gray-700 mt-3 rounded text-[1.5rem] font-thin active:scale-95 duration-100 transition-all">
        Create todo
      </button>
    </form>
  );
};

export default CreateTask;
