import { LogInPage } from "./pages/logIn/LogInPage.js";
import { UserContextProvider } from "./context/UserContext.js";

function App() {
  return (
    <UserContextProvider>
      <LogInPage />
    </UserContextProvider>
  );
}

export default App;
