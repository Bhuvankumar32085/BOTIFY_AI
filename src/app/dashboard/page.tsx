import DashboardClient from "@/components/DashboardClient";
import { getSession } from "@/lib/getSession";

const dashboard = async () => {
  const sesion = await getSession();
  return <div>
    <DashboardClient ownerId={sesion?.user?.id}/>
  </div>;
};

export default dashboard;
