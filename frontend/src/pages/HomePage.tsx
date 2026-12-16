import { strings } from '../content/strings';

export function HomePage(): JSX.Element {
  return (
    <section>
      <h1>{strings.home.title}</h1>
      <p>{strings.home.intro}</p>
    </section>
  );
}
