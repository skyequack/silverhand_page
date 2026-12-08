import type { Metadata } from 'next';
import TechnicalPage from '@/components/TechnicalPage';

export const metadata: Metadata = {
  title: 'Mechanical design | Silverhand',
  description: 'The Silverhand v2 finger linkage: one MG996 servo and one rigid PLA linkage per finger, FEA and measured range of motion.',
};

export default function Page() {
  return (
    <TechnicalPage
      index="1"
      title="Mechanical design"
      lede="A frame on the back of the hand. One servo and one rigid printed linkage for each of the index, middle and ring fingers."
      stats={[
        ['3', 'actuated fingers'],
        ['90°', 'measured curl per finger'],
        ['2.473', 'FEA minimum safety factor'],
        ['PLA', 'printed structure'],
      ]}
      figures={[
        {
          src: '/img/silverhand-v2-assembly.jpg',
          alt: 'CAD render of the Silverhand v2 assembly: a red hand plate with three grey finger cuffs and black linkages',
          caption: 'Silverhand v2 assembly, CAD render (June 2026).',
          width: 800,
          height: 740,
        },
        {
          src: '/img/silverhand-v2-fea.jpg',
          alt: 'Finite element mesh of the v2 hand frame and finger linkages, coloured by result from minimum (blue) to maximum (red)',
          caption: 'FEA of the frame and finger linkages. Yield-strength study, minimum safety factor 2.473.',
          width: 548,
          height: 689,
        },
      ]}
      parts={{
        title: 'Every printed part in v2',
        lede: 'Rendered straight from the v2 STL files used for printing. All parts are PLA. Names follow the CAD file names.',
        groups: [
          {
            title: 'Frame and housing',
            parts: [
              { src: '/img/parts/hand-frame.jpg', name: 'Hand frame', file: 'armlinkfesto.stl', alt: 'Render of the curved hand frame with servo mounting tabs and a row of pivot pins' },
              { src: '/img/parts/case.jpg', name: 'Case', file: 'case.stl', alt: 'Render of a plain rectangular case' },
            ],
          },
          {
            title: 'Finger cuffs',
            note: 'Two cuffs per finger: index, middle, ring',
            parts: [
              { src: '/img/parts/index-1.jpg', name: 'Index, cuff 1', file: 'Index1.stl', alt: 'Render of the first index finger cuff with linkage arms underneath' },
              { src: '/img/parts/index-2.jpg', name: 'Index, cuff 2', file: 'index2.stl', alt: 'Render of the second index finger cuff, a ring with two pivot lugs' },
              { src: '/img/parts/middle-1.jpg', name: 'Middle, cuff 1', file: 'middle1.stl', alt: 'Render of the first middle finger cuff with paired pivot arms' },
              { src: '/img/parts/middle-2.jpg', name: 'Middle, cuff 2', file: 'middle2.stl', alt: 'Render of the second middle finger cuff, an open ring with pivot lugs' },
              { src: '/img/parts/ring-1.jpg', name: 'Ring, cuff 1', file: 'ring1.stl', alt: 'Render of the first ring finger cuff with linkage arms' },
              { src: '/img/parts/ring-2.jpg', name: 'Ring, cuff 2', file: 'ring2.stl', alt: 'Render of the second ring finger cuff, a ring with two pivot lugs' },
            ],
          },
          {
            title: 'Linkage',
            note: 'L7 has a separate variant for the middle finger',
            parts: [
              { src: '/img/parts/link-l1.jpg', name: 'Link L1', file: 'L1.stl', alt: 'Render of link L1, a forked link with a cylindrical boss' },
              { src: '/img/parts/link-l2.jpg', name: 'Link L2', file: 'L2.stl', alt: 'Render of link L2, a straight link with a boss at one end' },
              { src: '/img/parts/link-l3.jpg', name: 'Link L3', file: 'l3.stl', alt: 'Render of link L3, a straight link with a boss at one end' },
              { src: '/img/parts/link-l4.jpg', name: 'Link L4', file: 'L4.stl', alt: 'Render of link L4, a forked link' },
              { src: '/img/parts/link-l5.jpg', name: 'Link L5', file: 'L5.stl', alt: 'Render of link L5, a thin forked link' },
              { src: '/img/parts/link-l6.jpg', name: 'Link L6', file: 'L6.stl', alt: 'Render of link L6, a double-ended forked link' },
              { src: '/img/parts/link-l7.jpg', name: 'Link L7', file: 'L7.stl', alt: 'Render of link L7, a forked link with a cylindrical boss' },
              { src: '/img/parts/link-l7-middle.jpg', name: 'Link L7, middle finger', file: 'L7 (middle).stl', alt: 'Render of the middle finger variant of link L7, a long thin link with a fork at one end' },
            ],
          },
        ],
      }}
      sections={[
        {
          title: 'Force path',
          body: 'Each finger has its own MG996 servo and its own rigid linkage. The servo turns the input arm. The linkage turns that rotation into flexion at the finger. Because the links are rigid, servo angle maps directly to finger angle. In the current firmware all three servos receive the same command, so the three fingers close together.',
          points: [
            'Measured range: 90° of curl per finger, 50° at the MCP joint and 40° at the PIP joint',
            'Measured on all three fingers: index, middle and ring',
            'Frame and linkages are 3D printed in PLA',
          ],
        },
        {
          title: 'Fitted to one hand',
          body: 'The linkage was sized from measurements of the wearer\'s own fingers. Segment lengths, arm lengths and pivot positions are parameters in the Fusion 360 sketch. Fitting another hand means changing those values and reprinting. This has not yet been done for a second person.',
        },
        {
          title: 'Strength and failure',
          body: 'A yield-strength FEA study of the linkage gave a minimum safety factor of 2.473 against a target of 1.00. The first design used sacrificial links meant to break before force reached the finger. That idea was dropped: a broken link would leave the frame and any remaining servo force sitting on the hand. The current design relies on the FEA margin and on PLA breaking cleanly rather than bending around the finger.',
          points: [
            'There is no deliberate mechanical fuse in this revision',
            'The FEA covers the loads modelled in that study only',
          ],
        },
        {
          title: 'Known limits',
          body: 'Actuation is open loop. Nothing measures finger position or force, so the controller cannot confirm that a commanded angle was reached. The thumb and little finger are not actuated.',
          points: [
            'Grip force: not yet measured',
            'Mass of the v2 device: not yet measured',
            'Comfort and fit: tested on one able-bodied user only (the author)',
          ],
        },
        {
          title: 'How the linkage got here',
          body: 'The earlier v1 design (2025) used a single MG996R and one four-bar linkage to close three fingers together. Attaching each finger at a single ring point was enough to move the finger but did not transfer load well, which led to the v2 per-finger linkage.',
        },
      ]}
      next={{ label: 'Electronics and sensing', href: '/deep-dive/electronics' }}
    />
  );
}
