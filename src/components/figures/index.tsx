import type { FigureId } from "@/content/types";
import { AccessTable } from "./access-table";
import { AgentLoop } from "./agent-loop";
import { AuditStrip } from "./audit-strip";
import { BeforeAfter } from "./before-after";
import { ForecastErrors } from "./forecast-errors";
import { RecoveryFigure } from "./recovery-bands";
import { TestSet } from "./test-set";

const figures = {
  recovery: RecoveryFigure,
  "before-after": BeforeAfter,
  access: AccessTable,
  "test-set": TestSet,
  audit: AuditStrip,
  forecast: ForecastErrors,
  "agent-loop": AgentLoop,
} satisfies Record<FigureId, React.ComponentType>;

export function Figure({ id }: { id: FigureId }) {
  const Component = figures[id];
  return <Component />;
}
