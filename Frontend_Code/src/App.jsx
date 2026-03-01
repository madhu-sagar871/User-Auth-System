import Loginsignuppage from "./Login-signup-page"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ForgetPassword from "./Forget-Password";
import VerificationCode from "./Verification-Code";

function App() {
 

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Loginsignuppage/>} />
         <Route path="/ForgetPassword" element={<ForgetPassword/>} />
         <Route path = "/VerificationCode"   element = {<VerificationCode/>}/>
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
