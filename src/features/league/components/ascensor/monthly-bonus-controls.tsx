import { hasBonusGiven } from "@/app/actions/classification-actions";
import { authServerService } from "@/features/auth/service/auth-server-service";
import BonusButton from "@/features/league/components/ascensor/bonus-button";
import type { CategoryClassification } from "@/features/league/types/classification";
import { isAdmin } from "@/lib/auth/permissions";

export default async function MonthlyBonusControls({
  classification,
  monthId,
}: {
  classification: CategoryClassification[];
  monthId: number;
}) {
  const user = await authServerService.getCurrentUser();
  if (!isAdmin(user)) return null;

  if (await hasBonusGiven(monthId)) {
    return (
      <span className="text-muted-foreground">
        (Ya se ha aplicado el bonus)
      </span>
    );
  }

  return <BonusButton classification={classification} month_id={monthId} />;
}
