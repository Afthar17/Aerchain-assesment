import { Toaster } from "react-hot-toast";
import AppRouter from "./routes/Approuter";
import { useEffect, useEffectEvent } from "react";
import { Loader } from "lucide-react";
import { useAuthStore } from "./store/useAuthStore";

const App = () => {
  const { isCheckingAuth, checkAuth } = useAuthStore();
  const authCheckEvent = useEffectEvent(checkAuth);
  useEffect(() => authCheckEvent, []);
  if (isCheckingAuth) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Loader size={50} className="animate-spin" />
        <p className="text-xl font-semibold mt-3 animate-bounce transition duration-300">
          Loading...
        </p>
      </div>
    );
  }

  return (
    <>
      <Toaster />
      <AppRouter />
    </>
  );
};

export default App;
