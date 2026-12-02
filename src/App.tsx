import { BrowserRouter, Route, Routes } from "react-router-dom";
import { DefaultProviders } from "./components/providers/default.tsx";
import AuthCallback from "./pages/auth/Callback.tsx";
import AppLayout from "./components/layout/AppLayout.tsx";
import Index from "./pages/Index.tsx";
import TrainingPage from "./pages/training/page.tsx";
import CompanionPage from "./pages/companion/page.tsx";
import ConsultingPage from "./pages/consulting/page.tsx";
import AboutPage from "./pages/about/page.tsx";
import InsightsPage from "./pages/insights/page.tsx";
import ArticlePage from "./pages/insights/article.tsx";
import ContactPage from "./pages/contact/page.tsx";
import OnlineTrainingPage from "./pages/online-training/page.tsx";
import CheckoutPage from "./pages/online-training/checkout.tsx";
import PaymentSuccessPage from "./pages/online-training/success.tsx";
import PaymentCancelPage from "./pages/online-training/cancel.tsx";
import CareerPage from "./pages/career/page.tsx";
import NotFound from "./pages/NotFound.tsx";

export default function App() {
  return (
    <DefaultProviders>
      <BrowserRouter>
        <Routes>
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route element={<AppLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/companion" element={<CompanionPage />} />
            <Route path="/consulting" element={<ConsultingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/article" element={<ArticlePage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/online-training" element={<OnlineTrainingPage />} />
            <Route path="/online-training/checkout" element={<CheckoutPage />} />
            <Route path="/online-training/success" element={<PaymentSuccessPage />} />
            <Route path="/online-training/cancel" element={<PaymentCancelPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </DefaultProviders>
  );
}
