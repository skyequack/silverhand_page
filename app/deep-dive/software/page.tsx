import type { Metadata } from 'next';
import TechnicalPage from '@/components/TechnicalPage';

export const metadata: Metadata = {
  title: 'Firmware and software | Silverhand',
  description: 'Arduino Nano firmware with a 250 Hz loop, and a PySide6 companion app for recording, calibration, training and validation.',
};

export default function Page() {
  return (
    <TechnicalPage
      index="5"
      title="Firmware and software"
      lede="One timed loop on the Nano, and a desktop app that records, calibrates, trains and checks models honestly."
      stats={[
        ['250 Hz', 'sampling loop'],
        ['50 Hz', 'servo update'],
        ['PySide6', 'companion app'],
        ['115200', 'serial baud'],
      ]}
      sections={[
        {
          title: 'Firmware loop',
          body: 'The Nano samples every 4 ms (250 Hz) and applies an 8-sample moving average. Servo commands update at 50 Hz. The filtered Sensor 1 value streams to the app at 100 Hz. Loop execution time was negligible against the 250 Hz budget, which leaves headroom. Memory is the tighter limit: the Nano has 2 KB of RAM.',
        },
        {
          title: 'States',
          body: 'The firmware has a small set of states: ACTIVE (proportional control), CAL_REST and CAL_FLEX (5 s calibration holds), LEARNING (stream EMG with servos disabled), MANUAL (position one servo from the app) and IDLE (servos off). The OLED shows the current state.',
          points: [
            'Commands are plain text over serial, for example MODE,SENSOR1_CAL_REST or STATUS',
            'The firmware boots into ACTIVE; a safe boot state is planned',
          ],
        },
        {
          title: 'Companion app',
          body: 'A Python desktop app built with PySide6. It talks to the Nano over USB serial. The core package holds serial I/O, filtering, features, training and model export. The GUI package holds the tabs.',
          points: [
            'Live plots of all three channels and a single-channel sensor test view',
            'Labelled recording with auto-stop trials (5 s default), saved raw and unfiltered as CSV',
            'Rejects trials with rail clipping, unstable rest, or rest drift over 25 ADC counts',
            'Leave-one-trial-out validation with a confusion matrix that copies as CSV',
            'Model export to JSON and a binary format with CRC check',
          ],
        },
        {
          title: 'One timing, both sides',
          body: 'An early version sampled at 500 Hz on the Nano but streamed at 100 Hz to the app, and the trainer assumed 500 Hz. Offline and on-device processing therefore saw different filters and window lengths. The fix was a single 250 Hz path and the same 8-sample average in both places. Treat this as a lesson: define the signal processing once.',
        },
        {
          title: 'Tests',
          body: 'The app\'s automated tests cover model serialization, CRC corruption detection, fixed class order and deployment compatibility. They passed at the time of the final report (July 2026).',
        },
      ]}
      next={{ label: 'Measured results', href: '/results' }}
    />
  );
}
