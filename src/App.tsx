import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import MainLayout from "@/layouts/MainLayout";
import Index from "./pages/Index";
import Diamonds from "./pages/Diamonds";
import Jewellery from "./pages/Jewellery";
import Timepieces from "./pages/Timepieces";
import Brands from "./pages/Brands";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Layout wrapper */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/diamonds-gemstones" element={<Diamonds />} />
              <Route path="/jewellery" element={<Jewellery />} />
              <Route path="/timepieces" element={<Timepieces />} />
              <Route path="/brands" element={<Brands />} />
              <Route path="/about-us" element={<About />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
