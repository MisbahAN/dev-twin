export function DashboardFooter(): React.JSX.Element {
  return (
    <footer className="mt-16 pb-8 text-center">
      <p className="text-xs text-stone-400">
        Built by{" "}
        <a
          href="https://misbahan.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-orange-500 transition-colors hover:text-orange-700"
        >
          Misbah
        </a>
        {" "}at the CodeGen Challenge at{" "}
        <a
          href="https://www.brilliantpowered.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-orange-500 transition-colors hover:text-orange-700"
        >
          Brilliant Harvest
        </a>
      </p>
    </footer>
  );
}
