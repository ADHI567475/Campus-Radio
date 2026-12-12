
import StudioStatus from "./StudioStatus";
import { Info } from "lucide-react";

export default function LiveNow() {
  return (
    <section className="mx-auto mt-24 max-w-7xl px-6">
      <div className="max-w-5xl mx-auto">
        <StudioStatus />

        {/* Development Notice */}
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />

          <div>
            <p className="text-sm font-semibold text-amber-300">
              Currently Under Development
            </p>

            <p className="mt-1 text-sm leading-6 text-zinc-400">
              Our live radio functionality is still in progress.
              We're working to bring you the experience soon.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
