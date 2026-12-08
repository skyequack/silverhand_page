import type { Metadata } from 'next';
import TechnicalPage from '@/components/TechnicalPage';

export const metadata: Metadata = {
  title: 'Power architecture | Silverhand',
  description: 'One 12 V battery split into a regulated 8 V branch for the EMG chain and Nano and a separate 6 V branch for the servos.',
};

export default function Page() {
  return (
    <TechnicalPage
      index="3"
      title="Power architecture"
      lede="One 12 V battery. A clean branch for the EMG chain and the Nano, and a separate branch for the servos."
      stats={[
        ['12 V', 'battery'],
        ['9 V → 8 V', 'buck, then linear regulator'],
        ['6 V', 'separate buck for servos'],
        ['±4 V', 'virtual-ground supply for EMG'],
      ]}
      sections={[
        {
          title: 'Two branches from one battery',
          body: 'Branch one: a buck converter steps 12 V down to 9 V, then a linear regulator brings it to 8 V. That 8 V rail feeds the Nano and the EMG conditioning stage. Branch two: a separate buck converter steps 12 V down to 6 V for the three servos. The buck stage does most of the voltage drop efficiently. The linear regulator only handles the last volt, where low noise matters.',
          points: [
            'Analog rail: divider and op-amp virtual ground for the EMG modules',
            'Digital rail: the same regulated 8 V into the Nano',
            'Motor rail: 6 V for three MG996 servos',
          ],
        },
        {
          title: 'Why it is split',
          body: 'EMG signals are millivolts at the skin. Servos draw current in short, large pulses. On a shared rail those pulses show up as noise in the EMG reading. Keeping the servo current on its own converter, with a short return path to the battery, stops that. All rails still share one ground. There is no galvanic isolation.',
        },
        {
          title: 'What was shown',
          body: 'During testing, powering the EMG modules straight from a buck converter output, with no regulation and no virtual ground, made their outputs saturate. Adding the 8 V regulated rail, the divider and the virtual-ground stage fixed it.',
        },
        {
          title: 'Not yet measured',
          body: 'Battery life, current draw under load and thermal behaviour have not been measured. The design assumes a stable battery voltage. Battery sag under heavy servo load is a known constraint, not something the electronics compensate for.',
        },
      ]}
      next={{ label: 'Control and validation', href: '/deep-dive/control' }}
    />
  );
}
