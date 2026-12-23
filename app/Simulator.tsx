import {useContext, useEffect, useMemo, useRef, useState, type ComponentType, type CSSProperties} from 'react';
import {createEngine, type Result, type Rules} from './simulation';
import {openingRun} from './opening';
import {exportCSV, pct, stops, summarize} from './analysis';
import {FlatBoard, type BoardProps} from './Board';
import {playerColors} from './boardGeometry';
import {DetailNavigation, Insights, linear, type Scale} from './Insights';
import {Controls, ruleNames} from './Controls';
import {Help, Settings} from './ModelDialogs';
import {Icon} from './icons';
import {Sound, useSoundEffects, type LoadSounds} from './sound';
import {drawerHeights, drawerSnaps, type DrawerSnap} from './ResultsDrawer';
import stanfordWordmark from './stanford-wordmark.svg';
import './styles.css';

const {games:initialGames, players:initialPlayers} = openingRun.result;
const testSeed = 806451973;
type Run = {result: Result; seed: number; rules: Rules};
type BayPhase = 'dry' | 'filling' | 'full' | 'draining';
type SimulatorProps = {Board3D?: ComponentType<BoardProps>; engine?: typeof createEngine; scale?: Scale; loadSounds:LoadSounds};

function download({result, seed, rules}: Run) {
  const link = document.createElement('a');
  const csv = exportCSV(result, rules, seed);
  const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
  link.download = `stanford-${rules}-${result.players}p-${seed}.csv`;
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Simulator({Board3D, engine = createEngine, scale = linear, loadSounds}: SimulatorProps) {
  const {Button,Toggle,ToggleGroup,CountSelect,Progress,runningIcon,ResultsDrawer} = useContext(Controls);
  const {sound,status,toggle} = useSoundEffects(loadSounds);
  const [bay, setBay] = useState<BayPhase>(() =>
    Board3D && typeof window !== 'undefined' && window.innerWidth >= 850 ? 'filling' : 'dry');
  const view = bay === 'filling' || bay === 'full' ? '3D' : '2D';
  const [unavailable, setUnavailable] = useState(false);
  const [heat, setHeat] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width:849px)').matches);
  const [viewportHeight,setViewportHeight] = useState(() => typeof window !== 'undefined' ? window.innerHeight : 844);
  const [drawerSnap, setDrawerSnap] = useState<DrawerSnap>(drawerSnaps[1]);
  const [hovered, setHovered] = useState<number|null>(null);
  const [selected, setSelected] = useState<number|null>(null);
  const viewingCard = selected !== null;
  const heights = useMemo(() => drawerHeights(viewportHeight,viewingCard),[viewportHeight,viewingCard]);
  const boardDrawerReserve = drawerHeights(viewportHeight,false).preview;
  const [modal, setModal] = useState<'help' | 'settings' | null>(null);
  const [games, setGames] = useState(initialGames);
  const [players, setPlayers] = useState(initialPlayers);
  const [run, setRun] = useState<Run>(openingRun);
  const [progress, setProgress] = useState<number|null>(null);
  const [replay, setReplay] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [testRun, setTestRun] = useState<Run|null>(null);
  const work = useRef<MessageChannel>();
  const panel = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement|null>(null);
  const dialogTrigger = useRef<HTMLButtonElement|null>(null);
  const simulationBar = useRef<HTMLDivElement>(null);
  const [cameraDock,setCameraDock] = useState<HTMLDivElement|null>(null);
  const rows = useMemo(() => summarize(run.result), [run]);
  const active = hovered ?? selected;
  const running = progress !== null;
  const tokens = useMemo(() => {
    const positions = Array<number>(run.result.players).fill(0);
    for (let i = 0; i < replay; i++) positions[run.result.turns[i]] = run.result.trail[i];
    return positions;
  }, [run, replay]);
  const player = run.result.turns[replay-1] ?? 0;
  const replayLength = run.result.trail.length;
  const dice = run.result.dice[replay-1];
  const boardProps: BoardProps = {
    active, heat, rows, tokens, player, dice, onHover:setHovered, onSelect:select,
    onUnavailable:() => { setUnavailable(true); setBay('dry'); },
  };

  useEffect(() => {
    const query = window.matchMedia('(max-width:849px)');
    const update = () => {
      setMobile(query.matches);
      setViewportHeight(window.innerHeight);
    };
    query.addEventListener('change', update);
    window.addEventListener('resize',update);
    update();
    return () => {
      query.removeEventListener('change', update);
      window.removeEventListener('resize',update);
    };
  }, []);

  function finishTide(full: boolean) {
    setBay(phase => {
      if (full && phase === 'filling') return 'full';
      if (!full && phase === 'draining') return 'dry';
      return phase;
    });
  }

  function stopWork() {
    work.current?.port1.close();
    work.current?.port2.close();
    work.current = undefined;
  }
  useEffect(() => stopWork, []);
  useEffect(() => {
    if (!playing || modal) return;
    const timer = window.setTimeout(() => {
      const {turns,dice,trail} = run.result;
      sound.roll(replay,turns[replay],dice[replay],stops[trail[replay]].kind,replay + 1 === replayLength);
      setReplay(replay + 1);
      if (replay + 1 === replayLength) setPlaying(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [playing, replay, replayLength, run, sound, modal]);

  useEffect(() => {
    if (!expanded || modal) return;
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        sound.play('shrink');
        setExpanded(false);
      }
    }
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [expanded, modal, sound]);

  function openDialog(kind:'settings'|'help', trigger:HTMLButtonElement) {
    sound.stop('replay');
    sound.play('open');
    dialogTrigger.current = trigger;
    setModal(kind);
  }

  function closeDialog() {
    sound.play('back');
    setModal(null);
  }

  useEffect(() => {
    const trigger = dialogTrigger.current;
    if (modal || !trigger) return;
    const frame = requestAnimationFrame(() => {
      // Starting a simulation disables Settings. Cancel is then the next action.
      const target = trigger.disabled ? simulationBar.current?.querySelector<HTMLButtonElement>('.primary') : trigger;
      target?.focus({preventScroll:true});
      dialogTrigger.current = null;
    });
    return () => cancelAnimationFrame(frame);
  }, [modal]);

  function select(id: number) {
    sound.play('square');
    const trigger = document.activeElement;
    const keyboard = trigger instanceof HTMLElement && trigger.matches(':focus-visible');
    if (selected === null && trigger instanceof HTMLElement) returnFocus.current = trigger;
    setSelected(id);
    setHovered(null);
    setExpanded(false);
    if (mobile && (expanded || drawerSnap === drawerSnaps[0])) setDrawerSnap(drawerSnaps[1]);
    requestAnimationFrame(() => {
      panel.current?.scrollTo(0,0);
      // A keyboard user may have already moved to a control on the new card.
      if (mobile && !keyboard) return;
      if (document.activeElement !== trigger && document.activeElement !== document.body) return;
      if (trigger instanceof HTMLElement && trigger.closest('.detail-nav')) return;
      const container = panel.current?.closest('.results-drawer') ?? panel.current;
      container?.querySelector<HTMLButtonElement>('.detail-nav button')?.focus({preventScroll:true});
    });
  }

  function backToRankings() {
    sound.play('back');
    setSelected(null);
    setHovered(null);
    if (mobile && drawerSnap === drawerSnaps[0]) setDrawerSnap(drawerSnaps[1]);
    requestAnimationFrame(() => {
      const target = returnFocus.current;
      if (mobile && !panel.current?.contains(target)) {
        panel.current?.scrollTo(0,0);
        target?.focus({preventScroll:true});
      } else target?.focus();
    });
  }

  function simulate(count: number, seed: number, rules: Rules, seats = players) {
    sound.stop('replay');
    sound.stop('result');
    sound.play('run');
    const simulation = engine(seed, rules, seats);
    setModal(null);
    setProgress(0);
    setPlaying(false);
    setReplay(0);
    setHovered(null);
    // Each local message schedules one batch. This lets the browser handle
    // input between batches without paying the delay of nested timers.
    const queue = new MessageChannel();
    work.current = queue;
    let done = 0;
    let lastPaint = performance.now();
    queue.port1.onmessage = () => {
      if (work.current !== queue) return;
      // Cap work between browser events at about 250,000 simulated rolls.
      const result = simulation.run(Math.min(count-done, Math.floor(2500 / seats)));
      done = result.games;
      if (done < count) {
        const now = performance.now();
        if (now - lastPaint > 50) {
          setProgress(done/count);
          lastPaint = now;
        }
        queue.port2.postMessage(null);
        return;
      }
      stopWork();
      sound.play('complete');
      const next = {result, rules, seed};
      if (seed === testSeed) setTestRun(next);
      setRun(next);
      setGames(count);
      setPlayers(seats);
      setProgress(null);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
    };
    queue.port2.postMessage(null);
  }

  const nextSeed = run.seed === testSeed ? 1891 : (run.seed + 1) % 100_000_000;
  const percent = Math.floor((progress ?? 0)*100);
  const heatKey = heat && <span className="heat-key" aria-label="Heatmap scale">
    <span>&lt;1.8%</span><i /><span>4%+</span>
  </span>;
  const results = <>
    <Insights active={active} selected={selected} rows={rows} result={run.result}
      onHover={setHovered} onSelect={select} scale={scale} test={run === testRun} mobile={mobile}
      onBack={backToRankings} rules={run.rules} />
    <footer>
      <Button variant="ghost" onClick={e => openDialog('help',e.currentTarget)}><Icon name="information-circle" data-icon="inline-start" />
        {ruleNames[run.rules]} · Seed {run.seed}</Button>
    </footer>
  </>;
  return <Sound.Provider value={sound}><main className="campus-app" data-expanded={expanded}>
    <div className="workspace" data-viewing-card={viewingCard} data-drawer-snap={drawerSnap}
      style={{'--drawer-preview-height':`${heights.preview}px`,'--board-drawer-reserve':`${boardDrawerReserve}px`} as CSSProperties}>
      <section className="studio" aria-label="Stanford board simulator" data-bay={bay}>
        <div className="view-tools" onPointerEnter={() => setHovered(null)}>
          <header className="masthead">
            <h1>
              <img className="brand" src={stanfordWordmark} alt="Stanford" width="148" height="31" />
              <span className="app-name">Monopoly Simulator</span>
            </h1>
            <nav>
              <Button variant="ghost" size="icon" aria-label="How it works" title="How it works"
                onClick={e => openDialog('help',e.currentTarget)}>
                <Icon name="book-open-01" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Export CSV" title="Export CSV"
                disabled={running} onClick={() => {
                  download(run);
                  sound.play('export');
                }}>
                <Icon name="download-04" />
              </Button>
            </nav>
          </header>
          {Board3D && !unavailable && <ToggleGroup<'3D'|'2D'> label="Board view" value={view}
            options={[{value:'3D',label:'3D',icon:<Icon name="cube" data-icon="inline-start" />},
              {value:'2D',label:'2D',icon:<Icon name="grid-view" data-icon="inline-start" />}]}
            onChange={next => {
              if (next === view) return;
              sound.play(next === '3D' ? 'expand' : 'shrink');
              sound.stop('water');
              setBay(next === '3D' ? 'filling' : 'draining');
            }} />}
          <Toggle pressed={heat} aria-label="Heatmap" onPressedChange={on => {
            sound.play(on ? 'raise' : 'lower');
            setHeat(on);
          }}
            title={view === '3D' ? 'Column height and color show each square’s share of all rolls' : 'Color shows each square’s share of all rolls'}>
            <span className="heat-label"><Icon name="layers-01" data-icon="inline-start" />Heatmap</span>
            {bay !== 'dry' && heatKey}
          </Toggle>
          <Button variant="secondary" size="icon" className="sound-toggle" aria-label="Sound effects"
            aria-pressed={status === 'on'} aria-disabled={status === 'unavailable'}
            aria-busy={status === 'starting'}
            title={status === 'unavailable' ? 'Sound unavailable in this browser' :
              status === 'starting' ? 'Cancel sound activation' :
              status === 'on' ? 'Mute sound effects' : 'Turn on sound effects'}
            onClick={status === 'unavailable' ? undefined : toggle}>
            <Icon name={status === 'on' ? 'volume-high' : 'volume-mute-02'} />
          </Button>
          <Button variant="secondary" size="icon" className="expand" aria-label={expanded ? 'Exit full view' : 'Expand board'}
            onClick={() => {
              sound.play(expanded ? 'shrink' : 'expand');
              setExpanded(!expanded);
            }}>
            <Icon name={expanded ? 'arrow-shrink' : 'arrow-expand'} data-icon="inline-start" />
          </Button>
        </div>
        <div className="viewport">
          {bay !== 'dry' && Board3D && <Board3D {...boardProps}
            cameraDock={cameraDock} draining={bay === 'draining'} onTideEnd={finishTide} />}
          {bay !== 'full' && <div className="flat-frame" ref={node => {
            if (node) node.inert = bay !== 'dry';
          }}>
            <FlatBoard {...boardProps} />
          </div>}
          {hovered !== null && <div className="board-tip">
            {hovered} · {rows[hovered].name}<b>{pct(rows[hovered].share)}</b>
          </div>}
        </div>
        <div className="control-dock">
          <div className="board-controls" ref={Board3D ? setCameraDock : undefined}
            style={{'--drawer-height':`${heights[drawerSnap]}px`} as CSSProperties}>
            {heatKey || (unavailable && <span className="view-notice">2D view · WebGL unavailable</span>)}
            <Button variant="ghost" className="replay" disabled={running} onClick={() => {
              sound.stop('replay');
              sound.play(playing ? 'pause' : 'play');
              if (replay >= replayLength) setReplay(0);
              setPlaying(!playing);
            }} aria-label={playing ? 'Pause replay' : 'Replay last game'}>
              <Icon name={playing ? 'pause' : 'play'} data-icon="inline-start" />
              {dice ? <span className="roll-info">
                <span className="player-tag" style={{background:playerColors[player]}} title={`Player ${player+1}`}>P{player+1}</span>
                <span className="roll-value"><span className="roll-prefix">Roll </span>{replay} · {dice[0]} + {dice[1]}</span>
                <strong title={stops[tokens[player]].name}>{stops[tokens[player]].name}</strong>
              </span> :
                playing ? 'Starting replay' : 'Replay last game'}
            </Button>
            {dice && <span className="sr-only" role="status">
              Player {player+1}, roll {replay} of {replayLength}. {dice[0]} and {dice[1]}. {stops[tokens[player]].name}.
            </span>}
            <div className="simulation-bar" ref={simulationBar}>
              <CountSelect kind="players" value={players} disabled={running} onChange={value => {
                sound.play('choose');
                setPlayers(value);
              }} />
              <CountSelect kind="games" value={games} disabled={running} onChange={value => {
                sound.play('choose');
                setGames(value);
              }} />
              <Button variant="ghost" size="icon" aria-label="Simulation settings" disabled={running}
                onClick={e => openDialog('settings',e.currentTarget)}><Icon name="sliders-horizontal" data-icon="inline-start" /></Button>
              <Button aria-label={running ? `Cancel · ${percent}%` : 'Run simulation'} onClick={() => {
                if (!running) return simulate(games, nextSeed, run.rules);
                stopWork();
                sound.play('cancel');
                setProgress(null);
                setGames(run.result.games);
                setPlayers(run.result.players);
              }}>
                {running ? <>{runningIcon}<span>Cancel<span className="run-extra"> · {percent}%</span></span></>
                  : <><Icon name="play" data-icon="inline-start" /><span>Run<span className="run-extra"> simulation</span></span></>}
              </Button>
              {running && <Progress value={percent} />}
            </div>
          </div>
        </div>
      </section>
      {!mobile && <div className="result-pane" ref={panel}>{results}</div>}
      {mobile && <ResultsDrawer visible={!expanded} snap={drawerSnap} heights={heights} onSnapChange={setDrawerSnap} panel={panel}
        header={selected !== null ? <DetailNavigation selected={selected} onBack={backToRankings} onSelect={select} />
          : drawerSnap === drawerSnaps[0] ? <span className="drawer-label">Strategies</span> : null}>{results}</ResultsDrawer>}
    </div>
    {modal === 'help' && <Help games={run.result.games} players={run.result.players} wasm={engine !== createEngine}
      has3D={!!Board3D && !unavailable} running={running}
      onClose={closeDialog} opened={testRun !== null} onOpen={() => {
        if (testRun) {
          sound.stop('replay');
          setRun(testRun); setGames(testRun.result.games); setPlayers(testRun.result.players);
          setReplay(0); setPlaying(false); closeDialog();
        }
        else simulate(initialGames, testSeed, 'campus', 1);
      }} />}
    {modal === 'settings' && <Settings games={games} players={players} seed={run === testRun ? 1891 : run.seed}
      rules={run.rules} onClose={closeDialog} onRun={simulate} />}
  </main></Sound.Provider>;
}
