// scenes: the four buildings. Home uses the house; each service page uses its own.
import { Arrive, Block, Front, Side, Slope, Top } from "./parts";
import css from "./build.module.css";

const gable = { clipPath: "polygon(50% 0, 100% 100%, 0 100%)" };

/** A hillside lot: grass on top, the cut earth on two sides. */
function Lot({ finish = 0.86 }: { finish?: number }) {
  return (
    <>
      <Slope x={-320} w={640} y1={95} z1={-260} y2={-35} z2={260} t="dirt" />
      <Side x={320} y={-120} z={260} d={520} h={215} t="earth" style={{ clipPath: "polygon(0 60.5%, 100% 0, 100% 100%, 0 100%)" }} />
      <Front x={-320} y={-120} z={260} w={640} h={85} t="earth" />
      <Arrive at={finish} from={0}>
        <Slope x={-320} w={640} y1={96} z1={-260} y2={-34} z2={260} t="lawn" />
      </Arrive>
    </>
  );
}

function Windows({ y }: { y: number }) {
  return (
    <>
      <Front x={-128} y={y} z={102} w={62} h={66} t="window" />
      <Front x={66} y={y} z={102} w={62} h={66} t="window" />
      <Side x={152} y={y} z={66} d={44} h={66} t="window" />
      <Side x={152} y={y} z={-22} d={44} h={66} t="window" />
    </>
  );
}

function Roof({ y }: { y: number }) {
  return (
    <>
      <Slope x={-166} w={332} y1={y + 92} z1={0} y2={y - 12} z2={118} t="shingle" />
      <Slope x={-166} w={332} y1={y + 92} z1={0} y2={y - 12} z2={-118} t="shingle" />
    </>
  );
}

function Steps() {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <Block key={i} x={-34} y={-12} z={116 + i * 15} w={68} h={80 - i * 16} d={15} t="concrete" />
      ))}
    </>
  );
}

/** A house from footings to front door. */
export function House() {
  return (
    <>
      <Lot />
      <Arrive at={0.02} over={0.12} from={-90}>
        <Block x={-150} y={-20} z={100} w={300} h={90} d={200} t="concrete" top="deck" />
      </Arrive>
      <Arrive at={0.2} over={0.1} from={150} out={0.8}>
        <Front x={-150} y={70} z={-98} w={300} h={120} t="studs" />
        <Side x={-150} y={70} z={100} d={200} h={120} t="studs" />
      </Arrive>
      <Arrive at={0.25} over={0.1} from={150} out={0.8}>
        <Side x={149} y={70} z={100} d={200} h={120} t="studs" />
        <Front x={-150} y={70} z={99} w={300} h={120} t="studs opening" />
      </Arrive>
      <Arrive at={0.33} over={0.1} from={170} out={0.62}>
        <Slope x={-160} w={320} y1={279} z1={0} y2={177} z2={116} t="rafters" />
        <Slope x={-160} w={320} y1={279} z1={0} y2={177} z2={-116} t="rafters" />
      </Arrive>
      <Arrive at={0.47} over={0.11} from={190}>
        <Roof y={190} />
        <Side x={150} y={190} z={100} d={200} h={92} t="siding" style={gable} />
        <Block x={70} y={232} z={-26} w={34} h={88} d={30} t="brick" />
      </Arrive>
      <Arrive at={0.68} over={0.16} from={0}>
        <Front x={-150} y={70} z={100.5} w={300} h={120} t="brick rise" />
        <Side x={151} y={70} z={100} d={200} h={120} t="brick rise" />
      </Arrive>
      <Arrive at={0.55} over={0.08} from={0}>
        <Windows y={98} />
      </Arrive>
      <Outline />
      <Arrive at={0.84} over={0.08} from={40}>
        <Front x={-22} y={70} z={102} w={44} h={86} t="door" />
        <Steps />
        <Block x={-142} y={-6} z={150} w={88} h={34} d={30} t="hedge" />
        <Block x={52} y={-6} z={150} w={88} h={34} d={30} t="hedge" />
      </Arrive>
    </>
  );
}

/** The outline of what is coming, drawn over the lot until the brick covers it. */
function Outline() {
  return (
    <div className={css.outline}>
      <Front x={-150} y={70} z={104} w={300} h={120} t="ghost" />
      <Side x={154} y={70} z={104} d={208} h={120} t="ghost" />
      <Slope x={-160} w={320} y1={283} z1={0} y2={179} z2={118} t="ghost" />
      <Front x={-22} y={70} z={104} w={44} h={86} t="ghost" />
    </div>
  );
}

/** A finished house whose roof lifts so a second story can go in. */
export function Addition() {
  return (
    <>
      <Lot finish={-1} />
      <Block x={-150} y={-20} z={100} w={300} h={90} d={200} t="concrete" top="deck" />
      <Block x={-150} y={70} z={100} w={300} h={120} d={200} t="brick" top="deck" />
      <Windows y={98} />
      <Front x={-22} y={70} z={102} w={44} h={86} t="door" />
      <Steps />
      <Block x={-142} y={-6} z={150} w={88} h={34} d={30} t="hedge" />
      <Block x={52} y={-6} z={150} w={88} h={34} d={30} t="hedge" />
      <Arrive at={0.24} over={0.14} from={90} out={0.7}>
        <Front x={-150} y={190} z={-98} w={300} h={110} t="studs" />
        <Side x={-150} y={190} z={100} d={200} h={110} t="studs" />
        <Side x={149} y={190} z={100} d={200} h={110} t="studs" />
        <Front x={-150} y={190} z={99} w={300} h={110} t="studs" />
      </Arrive>
      <Arrive at={0.48} over={0.16} from={0}>
        <Front x={-150} y={190} z={100.5} w={300} h={110} t="brick rise" />
        <Side x={151} y={190} z={100} d={200} h={110} t="brick rise" />
      </Arrive>
      <Arrive at={0.62} over={0.08} from={0}>
        <Windows y={212} />
        <Front x={-24} y={212} z={102} w={48} h={66} t="window" />
      </Arrive>
      <div className={`${css.group} ${css.lift}`}>
        <Roof y={190} />
        <Side x={150} y={190} z={100} d={200} h={92} t="siding" style={gable} />
      </div>
    </>
  );
}

/** One kitchen, before and after. */
export function Room() {
  return (
    <>
      <Top x={-220} y={0} z={-170} w={440} d={340} t="lino" />
      <Side x={-220} y={0} z={170} d={340} h={230} t="oldwall" />
      <Front x={-220} y={0} z={-170} w={440} h={230} t="oldwall" />
      <Front x={-46} y={104} z={-168} w={120} h={92} t="window" />
      <Arrive at={-1} from={0} out={0.16}>
        <Block x={-216} y={0} z={-104} w={160} h={78} d={62} t="oldcab" top="oldtop" />
        <Block x={84} y={0} z={-104} w={130} h={78} d={62} t="oldcab" top="oldtop" />
        <Block x={-216} y={136} z={-134} w={150} h={70} d={34} t="oldcab" />
      </Arrive>
      <Arrive at={0.24} over={0.1} from={0}>
        <Top x={-220} y={1} z={-170} w={440} d={340} t="oak" />
      </Arrive>
      <Arrive at={0.32} over={0.12} from={0}>
        <Side x={-219} y={0} z={170} d={340} h={230} t="newwall" />
        <Front x={-220} y={0} z={-169} w={440} h={230} t="newwall" />
        <Front x={-216} y={82} z={-168} w={432} h={30} t="tile" />
        <Front x={-46} y={104} z={-167} w={120} h={92} t="window" />
      </Arrive>
      <Arrive at={0.46} over={0.12} from={150}>
        <Block x={-216} y={0} z={-104} w={432} h={78} d={62} t="newcab" top="marble" />
      </Arrive>
      <Arrive at={0.56} over={0.12} from={110}>
        <Block x={-216} y={128} z={-134} w={150} h={92} d={34} t="newcab" />
        <Block x={96} y={128} z={-134} w={120} h={92} d={34} t="newcab" />
      </Arrive>
      <Arrive at={0.68} over={0.14} from={180}>
        <Block x={-96} y={0} z={74} w={220} h={80} d={80} t="island" top="marble" />
      </Arrive>
      <Arrive at={0.82} over={0.1} from={90}>
        <Front x={-50} y={172} z={34} w={34} h={58} t="lamp" />
        <Front x={36} y={172} z={34} w={34} h={58} t="lamp" />
      </Arrive>
    </>
  );
}

/** Four floors that stack up. The lower ones light up while the upper ones are still going in. */
export function Tower() {
  return (
    <>
      <Block x={-280} y={-40} z={210} w={560} h={40} d={420} t="earth" top="paving" />
      <Block x={-160} y={0} z={110} w={320} h={10} d={220} t="concrete" />
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={css.group}>
          <Arrive at={0.04 + i * 0.17} over={0.12} from={190}>
            {[-154, -54, 42, 144].map((x) => (
              <Front key={x} x={x} y={10 + i * 70} z={106} w={10} h={62} t="steel" />
            ))}
            {[106, 6, -94].map((z) => (
              <Side key={z} x={156} y={10 + i * 70} z={z} d={10} h={62} t="steel" />
            ))}
            <Block x={-164} y={72 + i * 70} z={114} w={328} h={10} d={228} t="concrete" />
          </Arrive>
          <Arrive at={0.24 + i * 0.17} over={0.12} from={0}>
            <Front x={-160} y={10 + i * 70} z={111} w={320} h={62} t="glass" />
            <Side x={161} y={10 + i * 70} z={110} d={220} h={62} t="glass" />
          </Arrive>
        </div>
      ))}
    </>
  );
}
