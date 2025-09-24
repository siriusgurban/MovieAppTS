import Footer from "./assets/components/Footer";
import Header from "./assets/components/Header";
import MyShopRoutes from "./routes/MyMovieRoutes";

function App() {
  return (
    <>
      <Header />
      <main>
        <MyShopRoutes />
      </main>
      <Footer />
    </>
  );
}

export default App;
