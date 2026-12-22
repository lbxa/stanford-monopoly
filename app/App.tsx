import {Simulator} from './Simulator';
import table from './tableSounds.json';

// The course builds this entry point offline with all the sounds included.
export default function App() {
  return <Simulator loadSounds={async () => ({table})} />;
}
