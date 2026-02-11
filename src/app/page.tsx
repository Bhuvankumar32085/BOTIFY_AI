import Footer from "@/components/Footer";
import HomeClient from "@/components/HomeClient";
import Navbar from "@/components/Navbar";
import { getSession } from "@/lib/getSession";

export default async function Home() {
  const sesion = await getSession();

  return (
    <>
      <Navbar email={sesion?.user?.email} />
      <HomeClient email={sesion?.user?.email}/>
      <Footer />
    </>
  );
}
