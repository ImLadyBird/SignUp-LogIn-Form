import pic from "../images/pic.svg";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { client } from "../LIB";
import { useNavigate } from "react-router";

const forSchema = z.object({
  username: z
    .string()
    .min(3, { message: "Username must be at least 3 characters" })
    .max(20, { message: "Username must be at most 20 characters" }),
  email: z.email({ message: "Email is not valid" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" })
    .max(20, { message: "Password must be at most 20 characters" }),
});

export default function Signup() {
    const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forSchema),
  });

  async function subForm(data) {
    try {
      const response = await client.post("/auth/local/register", data);
      console.log(response);
      navigate("/login");
    } catch {
      console.log("error");
    }
  }

  return (
    <div className="flex flex-row justify-center p-10 max max-h-screen max-w-1200px gap-5">
      <img src={pic} alt="picture" />
      <form
        className="flex flex-col justify-center  gap-10 items-center"
        onSubmit={handleSubmit(subForm)}
      >
        <h1 className="text-blue-500 text-l text-4xl font-bold">Sign Up</h1>
        <input
          {...register("username")}
          type="text"
          placeholder="Write your name"
          className="border-1 border-e-gray-950 rounded-md p-2"
        />
        <span className="text-red-500">{errors?.username?.message}</span>
        <input
          {...register("email")}
          type="email"
          placeholder="Write your email"
          className="border-1 border-e-gray-950 rounded-md p-2"
        />
        <span className="text-red-500">{errors?.email?.message}</span>
        <input
          {...register("password")}
          type="password"
          placeholder="Write your password"
          className="border-1 border-e-gray-950 rounded-md p-2"
        />
        <span className="text-red-500">{errors?.password?.message}</span>
        <button className="bg-blue-500 text-white rounded-md p-2 hover:bg-blue-700">
          Create an account
        </button>
      </form>
    </div>
  );
}
