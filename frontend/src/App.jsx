import { useState } from "react";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";

function App() {
  const [showRegister, setShowRegister] = useState(false);

  const goToRegister = () => setShowRegister(true);
  const goToLogin = () => setShowRegister(false);

  return (
    <>
      {showRegister ? (
        <RegisterPage onBackToLogin={goToLogin} />
      ) : (
        <LoginPage onCreateAccountClick={goToRegister} />
      )}
    </>
  );
}

export default App;
