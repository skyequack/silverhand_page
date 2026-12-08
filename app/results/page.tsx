import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Minus, TriangleAlert } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Results | Silverhand',
  description: 'Measured results from the Silverhand v2 prototype, the full finger-classification record, and what has not been measured.',
};

const phases = [
  ['I', '7-class TinyMLP (4-unit MLP, softmax)', 'MAV, RMS, waveform length (3 channels)', 'Random window split', '30 to 39%', 'Abandoned. Open collapsed into Rest; Index never predicted in one run; strong Rest/Close bias.'],
  ['II', '3-class TinyMLP + separate contraction calibration', 'Same as I, reduced to Index/Middle/Ring', 'Random window split', 'Not separately reported', 'Abandoned. Fewer classes did not fix trial-to-trial overlap.'],
  ['III', 'Normalized MAV + shrinkage LDA', 'Rest-subtracted, unit-normalized 3-channel activation direction', 'Random window split', 'About 42% (one session); Middle near zero in another', 'Abandoned. Normalized direction unstable across trials.'],
  ['IV', '9-feature normalized LDA', 'Normalized MAV, RMS, waveform length (9 total)', 'Leave-one-trial-out', 'About 33% (chance)', 'Abandoned. Extra features did not generalize.'],
  ['V', 'Hierarchical sensor-ratio classifier', 'middle_ratio, ring_ratio from rest-subtracted MAV', 'Leave-one-trial-out', 'About 35%', 'Kept for legacy loading only. Middle predicted in 65 of 1,528 windows.'],
  ['VI', 'Synchronized regularized linear softmax', '16 features: activation, proportion, std dev, waveform length, correlation, log magnitude', 'Leave-one-trial-out, trial majority', '67.7% train / 48.2% held-out windows / 40% trials', 'Best documented result. Below the acceptance target.'],
];

const confusion = [
  ['Index', 184, 96, 93],
  ['Middle', 74, 214, 83],
  ['Ring', 152, 81, 141],
] as const;

const recall = [
  ['Index', '49.3%'],
  ['Middle', '57.7%'],
  ['Ring', '37.7%'],
  ['Overall', '48.2%'],
];

const windows = [
  ['256 ms', 'Amplitude only', '47.2%', '6/15'],
  ['256 ms', 'Amplitude + shape + correlation', '59.4%', '10/15'],
  ['512 ms', 'Amplitude + shape + correlation', '64.0%', '10/15'],
  ['1.024 s', 'Amplitude + shape + correlation', '67.5%', '11/15'],
  ['1.024 s', '+ frequency features', '66.2%', '12/15'],
  ['2.048 s', '+ frequency features', '74.4%', '11/15'],
];

const correlation = [
  ['Sensor 1 and Sensor 2', '0.592'],
  ['Sensor 1 and Sensor 3', '0.549'],
  ['Sensor 2 and Sensor 3', '0.813'],
];

const measured = [
  '90° of curl per finger (50° MCP + 40° PIP), on index, middle and ring',
  'FEA minimum safety factor 2.473 against a target of 1.00 (yield criterion)',
  'Three-rail power with virtual ground removed the EMG saturation seen without it',
  'Firmware loop held 250 Hz; execution time was negligible against the budget',
  'Companion app tests passed: serialization, CRC corruption, class order, deployment compatibility',
];

const notMeasured = [
  'Grip force, assisted or unassisted',
  'End-to-end latency from muscle to finger',
  'Mass of the v2 device',
  'Battery life and current draw',
  'Any user other than the author (one able-bodied hand)',
];

const th = 'py-3 pr-4 text-left text-xs font-medium uppercase tracking-[.1em] text-[#7f8995]';
const td = 'py-3 pr-4 align-top';

export default function Results() {
  return (
    <>
      <section className="site-shell pb-16 pt-20">
        <p className="eyebrow">04 / Results</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_.7fr]">
          <h1 className="text-5xl font-semibold leading-[1.03] md:text-7xl">
            A working machine.<br />
            <span className="text-[#87919d]">An unresolved signal.</span>
          </h1>
          <p className="self-end text-lg text-[#a6adb7]">
            Silverhand turns muscle effort into assisted finger movement. It cannot tell which finger you meant to move. Both results are reported here in full. Source: final project report, July 2026, and the feasibility analysis behind it.
          </p>
        </div>
      </section>

      <section className="border-y border-[#29313a] bg-[#0e1216]">
        <div className="site-shell grid grid-cols-2 md:grid-cols-4">
          {[
            ['2.473', 'FEA minimum safety factor'],
            ['90°', 'curl per finger'],
            ['48.2%', 'held-out window accuracy'],
            ['6 / 15', 'held-out trials correct (40%)'],
          ].map(([v, l]) => (
            <div key={l} className="border-l border-[#29313a] p-6 first:border-l-0">
              <div className="metric-value text-3xl">{v}</div>
              <div className="mt-2 text-xs text-[#818995]">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="site-shell py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="rule-label">Measured</p>
            <h2 className="mt-5 text-3xl font-semibold">What held up</h2>
            <div className="mt-7 grid gap-3">
              {measured.map((x) => (
                <div key={x} className="flex gap-3 border-b border-[#29313a] py-4 text-sm text-[#bbc0c7]">
                  <Check className="shrink-0 text-[#78a8a4]" size={18} />
                  {x}
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="rule-label">Not measured yet</p>
            <h2 className="mt-5 text-3xl font-semibold">What has no number</h2>
            <div className="mt-7 grid gap-3">
              {notMeasured.map((x) => (
                <div key={x} className="flex gap-3 border-b border-[#29313a] py-4 text-sm text-[#bbc0c7]">
                  <Minus className="shrink-0 text-[#bd9b62]" size={18} />
                  {x}
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-[#8f98a4]">Until these are measured, this site gives no figure for them.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#29313a] bg-[#0d1014]">
        <div className="site-shell py-20">
          <p className="rule-label">Finger classification</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <h2 className="text-3xl font-semibold">Per-finger control was not achieved.</h2>
            <div className="border border-[#493f31] bg-[#17140f] p-6">
              <TriangleAlert className="text-[#bd9b62]" />
              <p className="mt-4 text-[#d9ccb4]">
                The goal was to move only the finger the user intended. Six approaches were tried. The best held-out result was 48.2% of windows and 40% of whole trials, against 33% chance and an 80% target. Rest versus effort and approximate effort level do work. That is why the running firmware closes all three fingers together.
              </p>
            </div>
          </div>

          <h3 className="mt-14 text-xl font-semibold">Classifier history</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[960px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#4a5663]">
                  <th className={th}>Phase</th>
                  <th className={th}>Approach</th>
                  <th className={th}>Features</th>
                  <th className={th}>Validation</th>
                  <th className={th}>Accuracy</th>
                  <th className={th}>Outcome</th>
                </tr>
              </thead>
              <tbody>
                {phases.map((r) => (
                  <tr key={r[0]} className="border-b border-[#252c34]">
                    <td className={`${td} font-mono text-[#7e9fc8]`}>{r[0]}</td>
                    <td className={`${td} text-[#d2d4d5]`}>{r[1]}</td>
                    <td className={`${td} text-[#9199a4]`}>{r[2]}</td>
                    <td className={`${td} text-[#9199a4]`}>{r[3]}</td>
                    <td className={`${td} metric-value`}>{r[4]}</td>
                    <td className={`${td} text-[#9199a4]`}>{r[5]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#7f8995]">Phases I to III used random window splits, which leak near-identical windows between training and test. Their figures are optimistic.</p>

          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">Final confusion matrix (phase VI)</h3>
              <p className="mt-2 text-sm text-[#8f98a4]">Leave-one-trial-out, windows. Rows are the actual finger, columns the prediction.</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[360px] border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#4a5663]">
                      <th className={th}>Actual \ Predicted</th>
                      <th className={th}>Index</th>
                      <th className={th}>Middle</th>
                      <th className={th}>Ring</th>
                    </tr>
                  </thead>
                  <tbody>
                    {confusion.map(([name, a, b, c], i) => (
                      <tr key={name} className="border-b border-[#252c34]">
                        <td className={`${td} text-[#d2d4d5]`}>{name}</td>
                        {[a, b, c].map((v, j) => (
                          <td key={j} className={`${td} metric-value ${i === j ? 'text-[#9cb8dc]' : 'text-[#9199a4]'}`}>{v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Per-class recall</h3>
              <p className="mt-2 text-sm text-[#8f98a4]">Training accuracy was 67.7%. The gap to 48.2% shows the model learned trial-specific detail.</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[260px] border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#4a5663]">
                      <th className={th}>Class</th>
                      <th className={th}>Recall</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recall.map(([c, r]) => (
                      <tr key={c} className="border-b border-[#252c34]">
                        <td className={`${td} text-[#d2d4d5]`}>{c}</td>
                        <td className={`${td} metric-value`}>{r}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-[#8f98a4]">
                The five Ring trials were classified as Ring, Index, Index, Index and Middle. Each wrong answer held for the whole 5 s trial, so smoothing the decision would not fix it.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">Window length and features</h3>
              <p className="mt-2 text-sm text-[#8f98a4]">Exploratory whole-trial cross-validation, five trials per class. Longer windows and shape features help, but no setting reaches the target.</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#4a5663]">
                      <th className={th}>Window</th>
                      <th className={th}>Features</th>
                      <th className={th}>Window accuracy</th>
                      <th className={th}>Correct trials</th>
                    </tr>
                  </thead>
                  <tbody>
                    {windows.map((r, i) => (
                      <tr key={i} className="border-b border-[#252c34]">
                        <td className={`${td} metric-value`}>{r[0]}</td>
                        <td className={`${td} text-[#9199a4]`}>{r[1]}</td>
                        <td className={`${td} metric-value`}>{r[2]}</td>
                        <td className={`${td} metric-value`}>{r[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-[#7f8995]">Frequency features may track effort or rhythm rather than anatomy, and may not hold across sessions or users.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Channel correlation</h3>
              <p className="mt-2 text-sm text-[#8f98a4]">Raw channel correlation in the most recent session.</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[300px] border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#4a5663]">
                      <th className={th}>Channel pair</th>
                      <th className={th}>Correlation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {correlation.map(([p, c]) => (
                      <tr key={p} className="border-b border-[#252c34]">
                        <td className={`${td} text-[#d2d4d5]`}>{p}</td>
                        <td className={`${td} metric-value`}>{c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-[#8f98a4]">
                Sensors 2 and 3 mostly measure the same thing. In an earlier analysis about 79% of the standardized variance lay on one shared direction. The three modules act like one effort sensor with a little extra spatial information. The modules also output a rectified envelope, which likely discards detail that could separate neighbouring muscles.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell grid gap-10 py-20 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <p className="rule-label">Interpretation</p>
          <h2 className="mt-5 text-3xl font-semibold">The validation method changed the project.</h2>
        </div>
        <div className="prose-panel space-y-5 text-lg">
          <p>
            Random window splits made early models look better than they were. Leave-one-trial-out validation removed that leak and showed the real performance.
          </p>
          <p>
            The conclusion is about <strong>signal separability, not model capacity</strong>. Every model family landed near the same place. With these conditioned modules and this electrode placement, reliable three-finger classification is not feasible. More model complexity on the same inputs is unlikely to change that.
          </p>
          <p>
            This negative result is useful. It points the next round of work at sensing, and it explains why the working control is a single proportional grip.
          </p>
          <Link href="/future" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#a9c1df]">
            Next steps <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
