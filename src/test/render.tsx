import { render, type RenderResult } from "@testing-library/react";
import type { ReactElement } from "react";
import { expectNoA11yViolations } from "@/test/a11y";

/**
 * Renders a section inside a <main> landmark, the way it sits on the page, then
 * asserts that axe finds nothing wrong with it.
 */
export async function renderAccessible(ui: ReactElement): Promise<RenderResult> {
  const result = render(<main>{ui}</main>);
  await expectNoA11yViolations(result.container);
  return result;
}
