import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { ticker } from '../data/skills';

export default function TechTicker() {
  const [paused, setPaused] = useState(false);
  return <div className={'marquee ' + (paused ? 'is-paused' : '')}>
    <span className="sr-only">Technologies include {ticker.join(', ')}.</span>
    <div className="marquee-clip" aria-hidden="true"><div className="marquee-track">
      {[0, 1].map(copy => <div className="marquee-row mono" key={copy}>{ticker.map(tech => <span key={tech}>{tech}</span>)}</div>)}
    </div></div>
    <button type="button" className="icon-button marquee-control" aria-label={paused ? 'Play technology ticker' : 'Pause technology ticker'}
      onClick={() => setPaused(!paused)}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
  </div>;
}
