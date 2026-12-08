import type { Metadata } from 'next';
import TechnicalPage from '@/components/TechnicalPage';

export const metadata: Metadata = {
  title: 'Electronics and sensing | Silverhand',
  description: 'Three conditioned surface-EMG modules, an Arduino Nano, an SSD1306 OLED and a KiCad PCB.',
};

export default function Page() {
  return (
    <TechnicalPage
      index="2"
      title="Electronics and sensing"
      lede="Three conditioned surface-EMG modules, one Arduino Nano, and wiring that keeps the motor side away from the signal side."
      stats={[
        ['3', 'EMG modules (A1 to A3)'],
        ['1', 'module used for control'],
        ['Nano', 'ATmega328P controller'],
        ['KiCad', 'schematic and PCB'],
      ]}
      sections={[
        {
          title: 'Sensing',
          body: 'Three surface-EMG modules sit on the forearm. Each module has its own electrodes and outputs one conditioned analog signal: a contraction envelope, not raw EMG. The Nano reads them on A1, A2 and A3. The firmware that runs today reads and controls from Sensor 1 (A1) only. The three-channel recordings used for the classifier work were made with the earlier, report-era firmware, which sampled all three inputs.',
          points: [
            'The modules rectify and smooth the signal internally, so detail useful for telling muscles apart may already be lost',
            'Electrode placement is assumed to be the same between sessions',
          ],
        },
        {
          title: 'Virtual ground',
          body: 'The modules need a split supply. A voltage divider on the regulated 8 V rail gives 8 V, 4 V and 0 V. An op-amp stage buffers the midpoint as a virtual ground, so the modules see +4 V, 0 V and -4 V. Without this stage, and without the regulated rail, the module outputs saturated at the top of the ADC range during testing. With it, the outputs tracked muscle activity.',
        },
        {
          title: 'Controller and interfaces',
          body: 'An Arduino Nano runs the control loop. The servos are driven from D9, D10 and D11. An SSD1306 128x64 OLED on I²C (A4, A5) shows state locally. A USB serial link at 115200 baud connects the Python companion app.',
          points: [
            'Analog inputs and PWM outputs sit on separate pin banks and separate wiring runs',
            'The Nano only sources the PWM control signals; servo current comes from the 6 V rail',
            'The power and signal circuit is laid out as a KiCad schematic and PCB',
          ],
        },
      ]}
      next={{ label: 'Power architecture', href: '/deep-dive/power' }}
    />
  );
}
