interface Props {
  displayName: string;
}

export function WelcomeHero({ displayName }: Props): React.JSX.Element {
  return (
    <div className="animate-fade-in-up">
      <h1 className="font-serif text-2xl font-bold text-stone-800">
        Welcome back, {displayName}
      </h1>
      <p className="mt-1 text-sm text-stone-500">
        Your AI-powered team knowledge hub
      </p>
    </div>
  );
}
