export const AuthIntro = () => {
  return (
    <section className="relative hidden lg:flex flex-1 flex-col justify-center overflow-hidden bg-sidebar-background px-12 xl:px-20">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-text-pinkest/10 blur-[120px]" />

      <div className="relative z-10 max-w-xl space-y-10">
        {/* Intro */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-text-pinkest">
            <span className="h-1.5 w-1.5 rounded-full bg-text-pinkest" />
            Webhook Inspector
          </div>

          <h1 className="text-4xl font-semibold leading-[1.2] tracking-tight text-text-primary xl:text-5xl">
            Stop guessing.
            <br />
            <span className="text-text-pinkest">Start inspecting.</span>
          </h1>

          <p className="max-w-md text-base leading-7 text-text-muted">
            A simple workspace to capture, inspect, and debug webhook requests.
            See exactly what your applications are sending, without digging
            through logs.
          </p>
        </div>

        {/* Feature list */}
        <div className="space-y-6 border-l border-border-default pl-5">
          <div className="space-y-1">
            <h3 className="text-sm font-medium text-text-primary">
              Real-time request capture
            </h3>
            <p className="text-sm leading-6 text-text-muted">
              Watch incoming webhook requests as they happen.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-medium text-text-primary">
              Inspect every detail
            </h3>
            <p className="text-sm leading-6 text-text-muted">
              Explore headers, payloads, HTTP methods, and more.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="text-sm font-medium text-text-primary">
              Keep everything organized
            </h3>
            <p className="text-sm leading-6 text-text-muted">
              Manage endpoints and access their request history from one place.
            </p>
          </div>
        </div>

        {/* Bottom note */}
        <p className="text-xs tracking-wide text-text-muted">
          LESS GUESSWORK. MORE VISIBILITY.
        </p>
      </div>
    </section>
  );
};
