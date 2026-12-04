import React from 'react';
import { DESIGNS, useDesign } from './DesignContext';
import './design-switch.css';

/**
 * Floating version switch (v1 ⇄ v2). Lives outside every design so it
 * looks identical in each. The original site is only listed while you
 * are viewing it (reached with ?design=current).
 */
export default function DesignSwitch() {
  const { design, setDesign } = useDesign();
  const options = [
    ...(design === DESIGNS.CURRENT ? [[DESIGNS.CURRENT, 'Original']] : []),
    [DESIGNS.REDESIGN, 'v1'],
    [DESIGNS.V2, 'v2'],
  ];

  return (
    <div className="ds-switch" role="group" aria-label="Site version">
      {options.map(([value, label]) => (
        <button key={value} type="button" className="ds-option" aria-pressed={design === value} onClick={() => setDesign(value)}>
          {label}
        </button>
      ))}
    </div>
  );
}
