import EmbedClient from "@/components/EmbedClient";
import { getSession } from "@/lib/getSession";

const embed = async () => {
  const sesion = await getSession();

  return (
    <div>
      <EmbedClient dataOwnerId={sesion?.user?.id} />
    </div>
  );
};

export default embed;
