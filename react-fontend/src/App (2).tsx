import { BrowserRouter as Router, Routes, Route } from "react-router";
import NotFound from "./pages/OtherPage/NotFound";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import Incomes from "./pages/Dashboard/Incomes/Incomes";
import AI from "./pages/Dashboard/AI/AI";
import Expenses from "./pages/Dashboard/Expenses/Expenses";
import Goals from "./pages/Dashboard/Goals/Goals";
import Gpay from "./pages/Dashboard/Payment/Gpay";


export const backendURL = "https://f5sswspauc.us-east-1.awsapprunner.com";
export const MLBackendURL = "https://plant-disease-detector-app-268120225816.us-central1.run.app";


export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route element={<AppLayout />}>
            <Route index path="/" element={<Home />} />

            <Route path="/incomes" element={<Incomes />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/ai-stats" element={<AI />} />
            <Route path="/goals" element={<Goals />} />
          </Route>
            <Route path="/gpay-design" element={<Gpay />} />


          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}
