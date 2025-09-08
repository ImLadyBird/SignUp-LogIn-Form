import { useNavigate } from "react-router";

export default function Dashboard() {
const navigate = useNavigate();

    function nav(){
       navigate("/login")
    }
  return (
     <div className="flex flex-col justify-center p-10 items-center max-h-screen max-w-1200px gap-5">
         <h1 className="text-blue-500 text-l text-4xl font-bold">Welcome to the dashboard!!!</h1>
         <button onClick={nav} className="bg-blue-500 text-white rounded-md p-2 hover:bg-blue-700">Exit</button>
        </div>
  )
}