import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import { FC } from "react";

const AppLayout: FC<LayoutProps<"/">> = ({ children }) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default AppLayout;
