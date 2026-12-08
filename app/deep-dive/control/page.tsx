import type { Metadata } from 'next';
import TechnicalPage from '@/components/TechnicalPage';

export const metadata: Metadata = {
  title: 'Control and validation | Silverhand',
  description: 'Proportional grip control from one EMG channel, and the six classifier attempts that showed finger selection does not work with this sensing.',
};

export default function Page() {
  return (
    <TechnicalPage
      index="4"
      title="Control and validation"
      lede="What runs today is simple: effort in, proportional closing out. Picking which finger to move was tried six ways and did not work."
      stats={[
        ['0 to 90°', 'proportional servo command'],
        ['5 s', 'rest and flex calibration'],
        ['48.2%', 'best held-out finger accuracy'],
        ['33%', 'chance for three fingers'],
      ]}
      sections={[
        {
          title: 'The control that runs',
          body: 'The firmware reads Sensor 1, smooths it with an 8-sample moving average, and maps it between two calibration points. Rest maps to 0°. Full flex maps to 90°. All three servos follow the same command, so the hand closes in proportion to effort.',
          points: [
            'Calibration: hold the hand relaxed for 5 s, then hold a full flex for 5 s; both values are saved in EEPROM with a check value',
            'Changes under 2° are ignored (deadband)',
            'The command is low-pass filtered, then limited to 120°/s and 360°/s² (firmware settings, not measured motion)',
            'Without a saved calibration the firmware uses wide factory endpoints',
          ],
        },
        {
          title: 'The control that was tried',
          body: 'The original goal was to move only the finger the user intended. Six classifier approaches were built, from a small neural network to several LDA variants to a regularized linear-softmax model. None was reliable. The best held-out result was 48.2% of windows and 6 of 15 whole trials (40%). Chance for three fingers is 33%. The full record is on the results page.',
        },
        {
          title: 'Validation without leakage',
          body: 'Early accuracy figures came from random window splits. Overlapping windows from the same trial ended up in both training and test sets, which inflated the numbers. The project switched to leave-one-trial-out validation: hold out one whole trial per class, train on the rest, test, repeat, then pool every held-out prediction into one confusion matrix.',
          points: [
            'Acceptance target set before deployment: at least 80% whole-trial accuracy and at least 75% recall per finger',
            'Best result: 40% whole-trial accuracy, recall 37.7% to 57.7% per finger',
          ],
        },
        {
          title: 'Why it failed',
          body: 'The limit is the signal, not the model. Sensors 2 and 3 correlate at 0.813, and in an earlier analysis about 79% of the standardized variance sat on one shared direction. The three modules behave like one contraction sensor with weak extra spatial information. Training accuracy (67.7%) was well above held-out accuracy (48.2%), so the model was learning trial-specific detail, not anatomy.',
          points: [
            'Works: telling rest from effort',
            'Works: an approximate effort level, 0 to 100% of the calibrated range',
            'Does not work: choosing index, middle or ring',
          ],
        },
        {
          title: 'Safety gaps',
          body: 'The current firmware boots straight into active control. It has no watchdog, no signal-fault detection and no command timeout yet. These are planned before anyone other than the author wears the device.',
        },
      ]}
      next={{ label: 'Firmware and companion app', href: '/deep-dive/software' }}
    />
  );
}
