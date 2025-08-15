import React, { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header/Header";

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Ստուգում ենք լոգին ստատուսը localStorage-ում
  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);
      navigate("/", { replace: true });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setEmail("");
    setPassword("");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <div className="flex-grow flex items-center justify-center px-4">
        <div className="w-full max-w-sm text-center">
          {isLoggedIn ? (
            <>
              <h2 className="text-2xl font-semibold mb-6">Դուք մուտք եք գործել</h2>
              <button
                onClick={handleLogout}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-full font-semibold transition"
              >
                Դուրս գալ
              </button>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-semibold mb-6">Մուտք</h2>
              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="text"
                  placeholder="Էլ. հասցե կամ հեռախոսահամար"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Գաղտնաբառ"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <p className="text-sm text-gray-600 text-left cursor-pointer hover:underline">
                  Մոռացել եք գաղտնաբա՞ռը:
                </p>

                <button
                  type="submit"
                  className="w-full bg-orange-400 hover:bg-orange-500 text-white py-3 rounded-full font-semibold transition mt-2"
                >
                  Մուտք
                </button>

                <div className="flex items-center my-3">
                  <hr className="flex-grow border-gray-300" />
                  <span className="px-2 text-gray-400 text-sm">կամ</span>
                  <hr className="flex-grow border-gray-300" />
                </div>

                <button
                  type="button"
                  className="w-full border border-orange-400 text-orange-500 py-3 rounded-full flex items-center justify-center gap-2 text-sm hover:bg-orange-50 transition"
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                    alt="Google"
                    className="w-5 h-5"
                  />
                  Մուտք Google-ի միջոցով
                </button>
              </form>

              <p className="mt-6 text-sm text-gray-600">
                Դեռ գրանցված չե՞ք․{" "}
                <span className="text-orange-500 hover:underline cursor-pointer">
                  Գրանցվել
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
