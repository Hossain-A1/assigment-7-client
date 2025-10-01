import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";

const PublicLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <Navbar />
      <main className='min-h-dvh max-w-6xl mx-auto'>{children}</main>
      <Footer />
    </>
  );
};

export default PublicLayout;
