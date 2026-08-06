import LoginPage from "./Login/page";
import RegisterPage from "./Register/page";
import TestPayment from "./TestPayment/page";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans text-gray-600">
      <LoginPage />
      {/* <TestPayment /> */}
    </div>
  );
}
