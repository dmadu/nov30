import { strings } from '../content/strings';

export function DashboardPage(): JSX.Element {
  return (
    <section>
      <h1>{strings.dashboard.title}</h1>
      <p>{strings.dashboard.placeholder}</p>
    </section>
  );
}
