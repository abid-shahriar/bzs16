import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StudentsProvider } from "@/context/StudentsContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loading from "@/components/Loading";
import ScrollToTop from "@/components/ScrollToTop";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

const Home = lazy(() => import("@/pages/Home"));
const StudentInfo = lazy(() => import("@/pages/StudentInfo"));

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ScrollToTop />
      <StudentsProvider>
        <Header />
        <main className="flex-1">
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/student-info" element={<StudentInfo />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </StudentsProvider>
    </QueryClientProvider>
  );
}

export default App;
