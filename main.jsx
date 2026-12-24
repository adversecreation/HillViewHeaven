import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const links = [
  ['Google', 'Google Review', import.meta.env.VITE_REVIEW_URL || 'https://search.google.com/local/writereview?placeid=ChIJobxoawBnfDkRmHR0wIx1h8I'],
  ['WhatsApp', 'WhatsApp', import.meta.env.VITE_WHATSAPP_URL || 'https://wa.me/919755595492'],
  ['Instagram', 'Instagram', import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/hillviewheaven_bhopal?knvt=MTZsMjk3Z2Z5Y3k5ZA==']
];

function Festoon({ left, right, height, sag, count }) {
  return <g className="strand" style={{transformOrigin: left + 'px ' + height + 'px'}}>
    <path d={`M${left} ${height} q${(right-left)/2} ${2*sag} ${right-left} 0`}
      stroke="#b8823c" fill="none" strokeWidth=".9"/>
    {Array.from({length: count}, (_, i) => {
      const t = (i + 1) / (count + 1);
      const x = left + (right - left) * t;
      const y = height + 4 * sag * t * (1 - t);
      return <g key={i} transform={`translate(${x} ${y})`}>
        <g className="bulb" style={{animationDelay: -i*.11+'s'}}>
          <path d="M0 0V7" stroke="#deb267" strokeWidth="1.2"/>
          <circle cy="8" r="2.4" style={{animationDelay: -i*.36+'s'}}/>
        </g>
      </g>;
    })}
  </g>;
}

function Terrace() {
  return <div className="terrace" aria-hidden="true">
    <img src="/terrace.png" alt=""/>
    <img className="canopy" src="/terrace.png" alt=""/>
    <svg className="lights" viewBox="0 0 340 510">
      <Festoon left={42} right={151} height={146} sag={26} count={7}/>
      <Festoon left={159} right={306} height={148} sag={14} count={10}/>
      {[[195,171],[270,170],[295,170],[80,273],[174,317],[156,211]].map(([x,y],i) =>
        <circle key={x} cx={x} cy={y} r="4" style={{animationDelay: -i*.67+'s'}}/>)}
    </svg>
  </div>;
}

function App() {
  const [intro, setIntro] = React.useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [loaded, setLoaded] = React.useState(0);
  if (intro) {
    const markReady = () => setLoaded(count => count + 1);
    const skip = () => setIntro(false);
    return <main className="intro">
      <div className={loaded === 2 ? 'stage ready' : 'stage'} onAnimationEnd={event => {
        if (event.animationName === 'exitScene') skip();
      }}>
        <img className="lawn" src="/lawn.png" alt="" onLoad={markReady} onError={skip}/>
        <img className="tree left-tree" src="/cafe.png" alt=""/>
        <img className="tree right-tree" src="/cafe.png" alt=""/>
        <div className="cafe">
          <img src="/cafe.png" alt="Rooftop café" onLoad={markReady} onError={skip}/>
          <strong>Hill View Heaven</strong>
        </div>
      </div>
    </main>;
  }
  return <main>
    <div className="scene">
      <header>
        <svg viewBox="0 0 400 82" aria-hidden="true">
          <path d="M1 70L65 50Q79 37 91 45L114 55M88 64L157 32Q180 26 198 10Q210 1 222 11L252 33L315 78M269 44L298 33Q309 27 320 36L398 75"/>
        </svg>
        <h1>Hill View<br/>Heaven</h1>
      </header>
      <Terrace/>
      <section>
        
        <nav aria-label="Hill View Heaven">
          {links.map(([icon,label,url]) => <a href={url} key={icon} target="_blank" rel="noreferrer">
            <ServiceIcon name={icon}/>{label}
          </a>)}
        </nav>
      </section>
    </div>
    <a className="credit" href="https://adversecreation.in/" target="_blank" rel="noreferrer">
      <img src="/adverse-creation.svg" alt="Adverse Creation"/>
    </a>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
function ServiceIcon({ name }) {
  const shapes = {
    Google: <path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.5L15.4 17c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22ZM6.4 13.8a6 6 0 0 1 0-3.6V7.6H3.1a10 10 0 0 0 0 8.8l3.3-2.6ZM12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6A6 6 0 0 1 12 6.1Z"/>,
    Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></g>,
    WhatsApp: <><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M3 21l1.3-4.7A9 9 0 1 1 8 20Z"/><path fill="currentColor" d="M8.2 6.7c-.6 0-1.4.9-1.4 2.1 0 2.7 4.1 7.5 7.8 8.1 1.3.2 2.8-.6 3-1.7l.1-.8-3-1.5-1.1 1.3c-1.5-.6-3.1-2-3.9-3.5l1-1.3-1.3-2.7z"/></>
  };
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">{shapes[name]}</svg>;
}




