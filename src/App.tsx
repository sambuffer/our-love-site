import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, MapPin, BookOpen, Mail, Gift, ChevronRight, Play, Pause, X, Sparkles, ArrowLeft } from 'lucide-react'

type Screen = 'home' | 'place' | 'diary' | 'surprise' | 'reasons' | 'music' | 'letter' | 'final'
const startDate = new Date('2026-06-08T00:00:00')
const journeyStepCount = 6
const gatePasswords = ['нельсон', 'нельсан']
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
const musicTrack = { title: 'Down On You', artist: 'Tokio Hotel', src: publicAsset('/music/down-on-you.mp3') }
const musicMoments = [
  { photo: publicAsset('/photos/music-track-01.jpg'), caption: 'Тихая прогулка, которую хочется запомнить' },
  { photo: publicAsset('/photos/music-track-02.jpg'), caption: 'Ты и твоё отражение — мой любимый кадр' },
  { photo: publicAsset('/photos/music-track-03.jpg'), caption: 'Тёплый взгляд из-под локонов' },
  { photo: publicAsset('/photos/music-track-04.jpg'), caption: 'Та самая красивая фотка ♡' },
]
const loveReasons = [
  'За твою улыбку.',
  'За твой милый взгляд.',
  'За твои карие глаза.',
  'За твои прекрасные локоны.',
  'За то, что ты умеешь меня рассмешить.',
  'За твои смешные шуточки.',
  'За твои тёплые комплименты(Ты тоже мой котеноек).',
  'За то, что рядом с тобой я могу быть собой.',
  'За то, как нам хорошо вместе.',
  'За розовые вещички, которые тебе так идут.',
  'За твои фотки, которые ты мне отправляешь.',
  'За то, что с тобой я смеюсь.',
  'За наши прогулки.',
  'За нашу остановку на улице Свободы.',
  'За наше особенное место на карте.',
  'За наши милейшие общие фото.',
  'За лучшие минуты вдвоём.',
  'За наши спонтанные прогулки.',
  'За то, что рядом с тобой спокойно.',
  'За то, что с тобой не скучно.',
  'За твоё чувство юмора.',
  'За твои прекрасные глаза и смешные реакции.',
  'За то, как ты увлекаешься своими делами.',
  'За то, что ты всегда настоящая.',
  'За то, как ты заботишься обо мне.',
  'За твои маленькие привычки.',
  'За то, что ты делишься со мной тем, что замечаешь.',
  'За обычные дни, которые хочется запомнить.',
  'За то, как ты меня слушаешь.',
  'За наши долгие и короткие разговоры.',
  'За то, что ты поддерживаешь даже самые глупые мои идеи.',
  'За твоё упрямство, когда ты чего-то хочешь.',
  'За твою нежнейшую сторону.',
  'За то, что ты умеешь меня удивлять.',
  'За твои искренние эмоции.',
  'За наши смешные моменты на фотках.',
  'За взгляды, которыми мы всё понимаем.',
  'За то, что рядом с тобой я чувствую себя счастливо.',
  'За то, что мне хочется делиться с тобой тем, как прошёл мой день.',
  'За твой самый мягкий голос.',
  'За твои самые теплые сообщения.',
  'За то, что ты поднимаешь мне настроение.',
  'За то, как ты замечаешь мелочи.',
  'За то, что я могу рассказать тебе всё.',
  'За наши маленькие планы.',
  'За то, что ты называешь меня котёнком.',
  'За то, как хорошо просто быть рядом.',
  'За то, как ты подбираешь слова.',
  'За твои волосы, запах которых я не забуду.',
  'За твою улыбку после моей даже плохой шутки.',
  'За то, что ты и нежная, и сильная.',
  'За то, что тебе интересно узнавать новое.',
  'За то, что рядом с тобой я хочу становиться лучше.',
  'За то, что ты говоришь честно.',
  'За то, как ты радуешься любимым вещам.',
  'За наши случайные совпадения.',
  'За все наши общие воспоминания.',
  'За каждую минуту вместе.',
  'За то, что ты умеешь поддержать меня.',
  'За то, что ты самостоятельная.',
  'За твою милоту.',
  'За новые воспоминания вместе.',
  'За то, как ты рассказываешь о том, что тебе нравится.',
  'За то, что ты не боишься быть яркой.',
  'За твою доброту.',
  'За наши объятия.',
  'За твою руку в моей.',
  'За то, что мне всегда мало времени с тобой.',
  'За наши маленькие секреты.',
  'За то, как с тобой обычная прогулка становится особенной.',
  'За всё, что у нас уже есть.',
  'За то, что мы остаёмся близкими, даже когда не рядом.',
  'За твой характер.',
  'За то, что ты не похожа на других.',
  'За любую твою версию — весёлую, сонную или серьёзную.',
  'За то, что мы строим планы вместе.',
  'За песню, которая напоминает мне о нас.',
  'За то, что наша история продолжается.',
  'За наши поцелуйчики на ходу.',
  'За то, как ты одеваешься.',
  'За то, как ты радуешься новому.',
  'За то, что терпишь мои неудачные шутки.',
  'За то, что с тобой даже самый обычный день хороший.',
  'За моменты, которые хочется пережить ещё раз.',
  'За то, что я всегда могу на тебя положиться.',
  'За твою заботу в мелочах.',
  'За то, что рядом с тобой я чувствую себя нужным.',
  'За то, что ты помнишь важное для нас.',
  'За то, что ты рядом, когда мне это нужно.',
  'За то, как ты замечаешь хорошее вокруг.',
  'За места, где мы ещё побываем.',
  'За фильмы, которые мы ещё посмотрим вместе.',
  'За то, что с тобой хочется пробовать новое.',
  'За письма, которые я ещё напишу тебе.',
  'За каждый день, когда ты рядом.',
  'За то, что ты для меня особенная.',
  'За то, что ты — это ты.',
  'За то, что я могу сказать тебе: люблю тебя.',
  'За то, что я жду нашего будущего.',
  'За то, что ты есть в моей жизни.',
]
const diaryPages = [
  { date: 'самое начало', emoji: '🌷', prompt: 'Наше первое фото', caption: 'Наша первая страничка', note: 'С этого кадра начинается наша маленькая коллекция воспоминаний. ♡', sticker: '✿', tone: '', photo: publicAsset('/photos/first.jpg') },
  { date: 'один из любимых дней', emoji: '📸', prompt: 'Добавим ваш снимок', caption: 'Тот самый момент', note: 'Есть моменты, которые хочется поставить на паузу и прожить ещё раз.', sticker: '♡', tone: 'lavender', tilt: true, photo: publicAsset('/photos/second.jpg'), portrait: true },
  { date: 'наши маленькие радости', emoji: '🧸', prompt: 'Здесь будет ещё фото', caption: 'Улыбка, которую люблю', note: 'Самые обычные дни становятся особенными, когда мы вместе.', sticker: '✧', tone: 'peach', photo: publicAsset('/photos/third.png') },
  { date: 'наши полгода', emoji: '💗', prompt: 'Фото наших полугода', caption: 'Шесть месяцев нас', note: 'Это только одна из первых глав. Продолжение обязательно будет…', sticker: '♥', tone: 'rose', tilt: true, photo: publicAsset('/photos/fourth.jpg') },
  { date: 'наши прогулки', emoji: '🌿', prompt: 'Здесь будет ещё фото', caption: 'Наши маленькие приключения', note: 'С тобой даже знакомые улицы каждый раз становятся особенными.', sticker: '✦', tone: 'lavender', photo: publicAsset('/photos/fifth.jpg') },
  { date: 'и ещё много впереди', emoji: '💌', prompt: 'Добавим новое воспоминание', caption: 'Продолжение нашей истории', note: 'Пусть впереди будет ещё много поводов улыбаться и держать друг друга за руку.', sticker: '♡', tone: 'rose', tilt: true, photo: publicAsset('/photos/sixth.jpg') },
]
const cosmicStars = Array.from({ length: 110 }, (_, i) => ({
  left: `${(i * 37) % 97 + 1}%`,
  top: `${(i * 53) % 91 + 4}%`,
  '--size': `${i % 9 === 0 ? 3 : 1 + i % 2}px`,
  '--delay': `${(i % 17) * -.21}s`,
  heart: i % 13 === 0,
} as React.CSSProperties & { heart: boolean }))
const cosmosMessages = [
  'Я рад, что ты есть в моей жизни.',
  'Я люблю твою улыбку.',
  'Мне хорошо рядом с тобой.',
]
const backgroundSymbols = ['♡','✿','✧','♥','❀','୨୧','✦','♡','❁','♥','✧','❀','♡','✿','✦','♥','❀','୨୧','♡','✧']

function BackgroundDoodles() {
  return <div className="ambient-doodles" aria-hidden="true">{backgroundSymbols.map((symbol,index)=><span key={index}>{symbol}</span>)}</div>
}

function App() {
  const [unlocked, setUnlocked] = useState(() => {
    try { return window.sessionStorage.getItem('our-love-unlocked') === 'yes' }
    catch { return false }
  })
  const [gatePasswordValue, setGatePasswordValue] = useState('')
  const [gateError, setGateError] = useState('')
  const [screen, setScreen] = useState<Screen>('home')
  const [diaryIndex, setDiaryIndex] = useState(-1)
  const [diaryDirection, setDiaryDirection] = useState<'next' | 'previous'>('next')
  const [diaryClosing, setDiaryClosing] = useState(false)
  const [diaryCoverReveal, setDiaryCoverReveal] = useState(false)
  const [diaryFinished, setDiaryFinished] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const [giftOpen, setGiftOpen] = useState(false)
  const [giftOpening, setGiftOpening] = useState(false)
  const [giftClosing, setGiftClosing] = useState(false)
  const [giftReturn, setGiftReturn] = useState(false)
  const [giftSeen, setGiftSeen] = useState(false)
  const [wishOpen, setWishOpen] = useState(false)
  const [constellationOn, setConstellationOn] = useState(false)
  const [hugBurst, setHugBurst] = useState(false)
  const [specialMessage, setSpecialMessage] = useState('')
  const [messageIndex, setMessageIndex] = useState(0)
  const [openReasons, setOpenReasons] = useState<Set<number>>(() => new Set())
  const [musicMoment, setMusicMoment] = useState(0)
  const [musicListened, setMusicListened] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)
  const diaryTouchStart = useRef<number | null>(null)

  const [, setTick] = useState(0)
  useEffect(() => {
    const timer = window.setInterval(() => setTick(v => v + 1), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const ms = Math.max(0, Date.now() - startDate.getTime())
  const elapsed = { days: Math.floor(ms / 86400000), hours: Math.floor(ms / 3600000) % 24, minutes: Math.floor(ms / 60000) % 60, seconds: Math.floor(ms / 1000) % 60 }

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    a.volume = 0.03
    const update = () => {
      const nextProgress = a.duration ? a.currentTime / a.duration : 0
      setProgress(nextProgress)
      setMusicMoment(Math.min(musicMoments.length - 1, Math.floor(nextProgress * musicMoments.length)))
    }
    a.addEventListener('timeupdate', update)
    return () => a.removeEventListener('timeupdate', update)
  }, [screen])

  function togglePlay() {
    const a = audioRef.current
    if (!a || !musicTrack.src) return
    if (playing) { a.pause(); setPlaying(false) }
    else { void a.play().then(() => { setPlaying(true); setMusicListened(true) }).catch(() => setPlaying(false)) }
  }
  function seekTrack(time: number) {
    const a = audioRef.current
    if (!a || !Number.isFinite(a.duration) || !a.duration) return
    a.currentTime = time
    const nextProgress = time / a.duration
    setProgress(nextProgress)
    setMusicMoment(Math.min(musicMoments.length - 1, Math.floor(nextProgress * musicMoments.length)))
  }
  function toggleReason(index: number) {
    setOpenReasons(current => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }
  function turnDiary(direction: 'next' | 'previous') {
    if (diaryClosing) return
    if (direction === 'next' && diaryIndex === diaryPages.length - 2) setDiaryFinished(true)
    if (direction === 'next' && diaryIndex === diaryPages.length - 1) {
      setDiaryClosing(true)
      window.setTimeout(() => {
        setDiaryIndex(-1)
        setDiaryDirection('previous')
        setDiaryClosing(false)
        setDiaryCoverReveal(true)
        window.setTimeout(() => setDiaryCoverReveal(false), 760)
      }, 580)
      return
    }
    setDiaryDirection(direction)
    setDiaryIndex(index => direction === 'next'
      ? index === -1 ? 0 : index + 1
      : index <= 0 ? -1 : index - 1)
  }
  function go(next: Screen) { setScreen(next); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  function toggleConstellation() {
    const show = !constellationOn
    setConstellationOn(show)
    setSpecialMessage(show ? 'Это созвездие нашей судьбы ♡' : 'Созвездие нашей судьбы снова спряталось среди звёзд.')
  }
  function sendHug() {
    setSpecialMessage('Крепко обнимаю тебя ♡')
    setHugBurst(true)
    window.setTimeout(() => setHugBurst(false), 1700)
  }
  function submitGatePassword(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (gatePasswords.includes(gatePasswordValue.trim().toLocaleLowerCase('ru-RU'))) {
      try { window.sessionStorage.setItem('our-love-unlocked', 'yes') } catch { /* Keep access for this tab. */ }
      setUnlocked(true)
      setGateError('')
    } else {
      setGateError('Код не подошёл. Попробуй ещё раз ♡')
      setGatePasswordValue('')
    }
  }
  function openGift() {
    if (giftOpening) return
    setGiftOpening(true)
    window.setTimeout(() => { setGiftOpening(false); setGiftOpen(true); setGiftSeen(true) }, 1350)
  }
  function closeGift() {
    if (giftClosing) return
    setGiftClosing(true)
    setWishOpen(false)
    window.setTimeout(() => {
      setGiftOpen(false)
      setGiftClosing(false)
      setConstellationOn(false)
      setHugBurst(false)
      setSpecialMessage('')
      setMessageIndex(0)
      setGiftReturn(true)
      window.setTimeout(() => setGiftReturn(false), 850)
    }, 720)
  }

  if (!unlocked) return <main className="entry-gate">
    <BackgroundDoodles/>
    <div className="entry-card password-entry-card">
      <div className="entry-heart"><Heart size={25} fill="currentColor"/></div>
      <span className="eyebrow">A LITTLE SECRET</span>
      <h1>Только для тебя</h1>
      <p className="gate-prompt">Войти сможет только тот,<br/>кто знает кличку твоего кота ♡</p>
      <form onSubmit={submitGatePassword}>
        <input className="gate-input gate-code-input" type="password" maxLength={20} autoComplete="off" aria-label="Кличка кота" placeholder="Имя кота" value={gatePasswordValue} onChange={event=>{setGatePasswordValue(event.target.value);setGateError('')}}/>
        {gateError && <p className="gate-error" role="alert">{gateError}</p>}
        <button className="gate-submit" type="submit" disabled={!gatePasswordValue.trim()}>Открыть нашу историю <Heart size={15} fill="currentColor"/></button>
      </form>
      <small className="gate-footnote">Маленький секрет для самого близкого человека</small>
    </div>
  </main>

  if (screen === 'final') return <main className="final-screen">
    <div className="final-sparkles" aria-hidden="true"><span>♡</span><span>✦</span><span>♥</span><span>✿</span><span>♡</span><span>✧</span><span>♥</span><span>❀</span></div>
    <motion.div className="final-heart-wrap" initial={{opacity:0,scale:.35}} animate={{opacity:1,scale:1}} transition={{type:'spring',stiffness:155,damping:12,delay:.18}}>
      <Heart className="final-heart" fill="currentColor" strokeWidth={1.25} aria-hidden="true"/>
    </motion.div>
    <motion.h1 initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.5}}>Я тебя люблю</motion.h1>
    <button className="final-restart" onClick={()=>go('home')}>Начать сначала <ChevronRight size={14}/></button>
  </main>

  return <div className="app-shell">
    <BackgroundDoodles/>
    <header className="topbar">
      <button className="brand" onClick={() => go('home')}><span className="brand-mark"><Heart size={16} fill="currentColor"/></span> our little universe</button>
      <span className="top-date">08 · 06 · 2026</span>
    </header>

    <main>
      <AnimatePresence mode="wait">
        {screen === 'home' && <motion.section key="home" className="home-screen" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
          <div className="hero">
            <div className="hero-side-decor hero-side-decor-left" aria-hidden="true"><span>♡</span><span>✧</span><span>୨୧</span><span>❀</span><span>♡</span></div>
            <div className="hero-side-decor hero-side-decor-right" aria-hidden="true"><span>♡</span><span>❀</span><span>✦</span><span>୨୧</span><span>♡</span></div>
            <div className="eyebrow"><span/> OUR STORY <span/></div>
            <h1>Мир, который<br/><em>стал нашим</em></h1>
            <p className="hero-copy">Маленькое место, где собраны наши моменты,<br className="desktop-only"/> улыбки и всё самое дорогое.</p>
            <div className="hero-heart"><Heart size={26} strokeWidth={1.3}/></div>
          </div>
          <div className="counter-card">
            <div className="counter-label">МЫ ВМЕСТЕ УЖЕ</div>
            <div className="counter-days"><span>{elapsed.days}</span><small>дней</small></div>
            <div className="counter-units"><span>{String(elapsed.hours).padStart(2,'0')}<small>часов</small></span><i>:</i><span>{String(elapsed.minutes).padStart(2,'0')}<small>минут</small></span><i>:</i><span>{String(elapsed.seconds).padStart(2,'0')}<small>секунд</small></span></div>
            <div className="counter-foot">и это только начало ♡</div>
          </div>
          <div className="journey-intro">
            <span className="eyebrow">НАША ИСТОРИЯ · 6 ГЛАВ</span>
            <p>Место встречи, наш дневник, маленький подарок и сто причин. Потом — наша музыка. А в конце письмо для тебя.</p>
            <div className="journey-roadmap" aria-label="Порядок истории">
              <span><i>01</i> Место</span><span><i>02</i> Дневник</span><span><i>03</i> Подарок</span><span><i>04</i> Причины</span><span><i>05</i> Музыка</span><span><i>06</i> Письмо</span>
            </div>
            <button className="journey-start" onClick={()=>go('place')}>Начать нашу историю <ChevronRight size={17}/></button>
          </div>
          <p className="home-signoff">создано с любовью, только для тебя <Heart size={13} fill="currentColor"/></p>
        </motion.section>}

        {screen === 'place' && <SubScreen step={1} nextLabel="Дальше — к дневнику" onBack={()=>go('home')} onNext={()=>go('diary')} title="Точка отсчёта" subtitle="Остановка на улице свободы" icon={<MapPin/>}>
          <div className="place-card">
            <div className="map-pin-art"><div className="map-ring"><Heart fill="currentColor"/></div><span>55.796430 · 49.123506</span></div>
            <div className="place-copy"><span className="eyebrow">OUR FIRST PLACE</span><h3>Именно здесь<br/><em>началась наша история</em></h3><p>Остановка «Площадь Свободы», Казань. Маленькая точка на карте, которая стала для нас особенной.</p>
            <a className="primary-link" href="https://yandex.ru/maps/?ll=49.123506%2C55.796430&z=18&pt=49.123506%2C55.796430" target="_blank" rel="noreferrer">Открыть в Яндекс Картах <ChevronRight size={16}/></a></div>
          </div>
          <div className="map-frame"><iframe title="Место знакомства" src="https://www.openstreetmap.org/export/embed.html?bbox=49.1208%2C55.7948%2C49.1262%2C55.7982&layer=mapnik&marker=55.796430%2C49.123506" loading="lazy"/></div>
        </SubScreen>}

        {screen === 'diary' && <SubScreen step={2} nextLabel="Дальше — к подарку" nextDisabled={!diaryFinished} nextHint={!diaryFinished?'Листай дневник до последней страницы, чтобы продолжить ♡':''} onBack={()=>go('place')} onNext={()=>go('surprise')} title="Наш фото-дневник" subtitle="Листай страницы — на каждой будет маленький кусочек нашей истории." icon={<BookOpen/>}>
          <div className="diary-wrap">
            {diaryIndex < 0 ? <button className={`diary-cover ${diaryCoverReveal?'reveal':''}`} onClick={()=>turnDiary('next')} aria-label="Открыть дневник">
              <span className="cover-decoration">♡　✿　♡</span><span className="cover-title">Наши<br/>моменты</span><span className="cover-subtitle">том I · 2026</span><span className="cover-bottom">открыть дневник ↓</span>
            </button> : <div className="diary-book open" onTouchStart={e=>{diaryTouchStart.current=e.changedTouches[0].screenX}} onTouchEnd={e=>{const start=diaryTouchStart.current; if(start===null)return; const dx=e.changedTouches[0].screenX-start; diaryTouchStart.current=null; if(Math.abs(dx)>45)turnDiary(dx<0?'next':'previous')}}>
              <article key={diaryIndex} className={`diary-page active ${diaryClosing?'close-to-cover':`flip-${diaryDirection}`} ${diaryPages[diaryIndex].portrait?'portrait-page':''}`}>
                <span className="page-number">{String(diaryIndex+1).padStart(2,'0')}</span><div className="page-date">{diaryPages[diaryIndex].date}</div>
                <div className={`polaroid ${diaryPages[diaryIndex].tilt?'tilt':''}`}><div className={`photo-placeholder ${diaryPages[diaryIndex].tone} ${diaryPages[diaryIndex].portrait?'portrait':''}`}>{diaryPages[diaryIndex].photo ? <img src={diaryPages[diaryIndex].photo} alt={diaryPages[diaryIndex].caption}/> : <><span>{diaryPages[diaryIndex].emoji}</span><small>{diaryPages[diaryIndex].prompt}</small></>}</div><div className="photo-caption">{diaryPages[diaryIndex].caption}</div></div>
                <p className="page-note">{diaryPages[diaryIndex].note}</p><div className="page-note-decoration" aria-hidden="true"><span>✧</span><span>♡</span><span>✧</span></div>
              </article>
            </div>}
            <div className="diary-controls"><button className="diary-nav" disabled={diaryIndex<0||diaryClosing} onClick={()=>turnDiary('previous')}>← Назад</button><span>{diaryClosing?'Закрываем дневник…':diaryIndex<0?'Обложка':`Страница ${diaryIndex+1} из ${diaryPages.length}`}</span><button className="diary-nav" disabled={diaryClosing} onClick={()=>turnDiary('next')}>{diaryIndex===diaryPages.length-1?'На обложку ↺':'Листать →'}</button></div>
          </div>
        </SubScreen>}

        {screen === 'surprise' && <SubScreen step={3} nextLabel="Дальше — к причинам" onBack={()=>go('diary')} onNext={()=>go('reasons')} nextDisabled={!giftSeen} nextHint={!giftSeen?'Открой подарок, чтобы продолжить ♡':''} title="Маленькое чудо" subtitle="Я приготовил для тебя подарок" icon={<Gift/>}>
          <div className={`surprise-stage ${giftOpen?'revealed':''} ${giftClosing?'closing':''}`}>
            {!giftOpen ? <button className={`gift-trigger ${giftOpening?'opening':''} ${giftReturn?'returning':''}`} onClick={openGift} disabled={giftOpening}><span className="gift-box-art" aria-hidden="true"><span className="gift-box-base"><i/></span><span className="gift-box-lid"/><span className="gift-box-rays">✦　✧　✦</span></span><b>{giftOpening?'Твой космос раскрывается…':'Открыть подарок'}</b><small>{giftOpening?'Лови первые звёзды':'Нажми, и пусть случится маленькое чудо'}</small></button> :
              <div className={`cosmos-scene ${giftClosing?'closing':''}`}>
                <div className="cosmos-stars" aria-hidden="true">{cosmicStars.map(({heart,...style},i)=><span key={i} className={heart?'cosmos-heart-star':''} style={style}>{heart?'♥':''}</span>)}</div>
                <div className="cosmos-orbit orbit-one" aria-hidden="true"/><div className="cosmos-orbit orbit-two" aria-hidden="true"/>
                {constellationOn && <svg className="heart-constellation" viewBox="0 0 240 190" aria-hidden="true"><path d="M120 168 C94 146 31 102 31 64 C31 35 70 23 95 43 L120 63 L145 43 C170 23 209 35 209 64 C209 102 146 146 120 168 Z"/><circle cx="31" cy="64" r="3.5"/><circle cx="120" cy="63" r="3.5"/><circle cx="209" cy="64" r="3.5"/><circle cx="120" cy="168" r="3.5"/></svg>}
                <div className="cosmos-heart"><Heart size={82} fill="currentColor"/><span>ТЫ — МОЙ КОСМОС</span></div>
                {hugBurst && <div className="hug-hearts" aria-hidden="true"><span>♥</span><span>♡</span><span>♥</span><span>♡</span><span>♥</span><span>♡</span></div>}
                <button className="cosmos-action cosmos-message-action" onClick={()=>{setMessageIndex(index=>(index+1)%cosmosMessages.length);setSpecialMessage('')}}><Sparkles/><span>Послание</span></button>
                <button className={`cosmos-action cosmos-constellation ${constellationOn?'selected':''}`} aria-pressed={constellationOn} onClick={toggleConstellation}><Heart/><span>{constellationOn?'Скрыть':'Созвездие'}</span></button>
                <button className="cosmos-action cosmos-wish" onClick={()=>setWishOpen(true)}><Sparkles/><span>Желание</span></button>
                <button className="cosmos-action cosmos-hug-action" onClick={sendHug}><Heart fill="currentColor"/><span>Обнять</span></button>
                <motion.p className="cosmos-message" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} key={specialMessage || messageIndex}>{specialMessage || cosmosMessages[messageIndex]} <Heart size={14} fill="currentColor"/></motion.p>
                {wishOpen && <div className="wish-overlay" role="dialog" aria-modal="true" aria-label="Загадай желание"><div className="wish-card"><Sparkles size={24}/><h3>Загадай желание</h3><p>Пусть в твоей вселенной всегда будет место для маленьких чудес.</p><button onClick={()=>setWishOpen(false)}>Я загадал(а) <Heart size={13} fill="currentColor"/></button></div></div>}
                <button className="cosmos-replay" onClick={closeGift} disabled={giftClosing}>{giftClosing?'Закрывается…':'Закрыть подарок'} <X size={14}/></button>
              </div>}
          </div>
        </SubScreen>}

        {screen === 'reasons' && <SubScreen step={4} nextLabel="Дальше — к пластинке" onBack={()=>go('surprise')} onNext={()=>go('music')} title="100 причин, почему я тебя люблю" subtitle="Я собрал здесь 100 вещей, которые люблю в тебе." icon={<Heart/>}>
          <div className="reasons-intro"><span>{openReasons.size}</span> из 100 открыто <Heart size={14} fill="currentColor"/></div>
          <div className="reasons-grid">
            {loveReasons.map((reason, index) => <button key={index} className={`reason-tile ${openReasons.has(index)?'revealed':''}`} onClick={()=>toggleReason(index)} aria-expanded={openReasons.has(index)} aria-label={openReasons.has(index)?`Причина ${index+1}: ${reason}`:`Открыть причину ${index+1}`}>
              {openReasons.has(index) ? <><small>ПРИЧИНА {String(index+1).padStart(2,'0')}</small><span>{reason}</span></> : <><Heart size={17}/><small>{String(index+1).padStart(2,'0')}</small></>}
            </button>)}
          </div>
        </SubScreen>}

        {screen === 'music' && <SubScreen step={5} nextLabel="Дальше — к письму" nextDisabled={!musicListened} nextHint={!musicListened?'Включи нашу песню, чтобы продолжить ♡':''} onBack={()=>go('reasons')} onNext={()=>go('letter')} title="Наша музыкальная пластинка" subtitle="Одна песня и несколько наших моментов ♡" icon={<Play/>}>
           <div className="vinyl-layout">
             <figure className="vinyl-photo">
               <AnimatePresence mode="wait">
                 <motion.img key={musicMoments[musicMoment].photo} src={musicMoments[musicMoment].photo} alt={musicMoments[musicMoment].caption} initial={{opacity:0,scale:.985}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:1.015}} transition={{duration:.35}}/>
               </AnimatePresence>
               <figcaption>{musicMoments[musicMoment].caption}</figcaption>
             </figure>
            <div className="vinyl-console">
              <div className="vinyl-now-playing">
                <div className={`vinyl-disc ${playing?'spinning':''}`} aria-hidden="true"><div className="vinyl-label"><Heart size={18} fill="currentColor"/></div></div>
                <div className="vinyl-track-meta"><span>НАША ПЕСНЯ</span><strong>{musicTrack.title}</strong><small>{musicTrack.artist}</small>
                  <input className="vinyl-progress" type="range" min="0" max={duration || 1} step="0.1" value={duration ? Math.min(progress*duration,duration) : 0} onChange={event=>seekTrack(Number(event.currentTarget.value))} disabled={!duration} aria-label="Перемотка песни" style={{background:`linear-gradient(90deg, #c77596 ${duration ? progress*100 : 0}%, #ead4db ${duration ? progress*100 : 0}%)`}}/>
                  <div className="vinyl-controls"><button className="vinyl-play" onClick={togglePlay}>{playing?<Pause size={15}/>:<Play size={15}/>} {playing?'Пауза':'Включить'}</button></div>
                </div>
              </div>
              <aside className="vinyl-note"><span>ПОЧЕМУ Я ВЫБРАЛ ЭТУ ПЕСНЮ</span><p>Просто захотелось добавить её сюда. Пусть теперь она будет нашей ♡</p></aside>
            </div>
            <audio ref={audioRef} src={musicTrack.src} preload="metadata" onLoadedMetadata={event=>setDuration(event.currentTarget.duration)} onDurationChange={event=>setDuration(event.currentTarget.duration)} onEnded={()=>{setPlaying(false);setProgress(0);setMusicMoment(0)}} onPause={()=>setPlaying(false)} onPlay={()=>{setPlaying(true);setMusicListened(true)}}/>
          </div>
        </SubScreen>}

        {screen === 'letter' && <SubScreen step={6} nextLabel="Дальше" onBack={()=>go('music')} onNext={()=>go('final')} nextDisabled={!letterOpen} nextHint={!letterOpen?'Открой письмо — это последняя глава ♡':''} title="Несколько слов тебе" subtitle="Хочу сказать тебе пару простых слов" icon={<Mail/>}>
          <div className={`letter-scene ${letterOpen?'is-open':''}`}>
            <button className="envelope" onClick={()=>setLetterOpen(v=>!v)} aria-expanded={letterOpen}>
              <span className="envelope-back"/><span className="letter-sheet"><span>Моей любимой</span><Heart fill="currentColor" size={18}/></span><span className="envelope-front"/><span className="envelope-flap"/><span className="envelope-seal">♡</span>
            </button>
            <p>{letterOpen?'':'Нажми на конверт, чтобы открыть письмо'}</p>
            {letterOpen && <motion.article className="letter-text" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}}><h3>Моя любимая,</h3><p>Я так рад, что однажды ты появилась в моей жизни. С тобой всё стало теплее и лучше. Спасибо тебе за твою нежность, за улыбки и за то, что ты просто есть. Я безумно тебя люблю — больше, чем умею объяснить словами. Очень хочу, чтобы впереди у нас было ещё много счастливых дней вместе.</p><p className="signature">Твой человек ♡<br/>Бя ♡</p></motion.article>}
          </div>
        </SubScreen>}
      </AnimatePresence>
    </main>
    <footer>made with love <Heart size={12} fill="currentColor"/></footer>
  </div>
}

function SubScreen({title,subtitle,onBack,onNext,nextLabel,nextDisabled=false,nextHint='',step,icon,children}:{title:string,subtitle:string,onBack:()=>void,onNext:()=>void,nextLabel:string,nextDisabled?:boolean,nextHint?:string,step:number,icon:React.ReactNode,children:React.ReactNode}) {
  return <motion.section className="sub-screen" initial={{opacity:0,x:18}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-18}} transition={{duration:.24}}>
    <div className="page-side-decor page-side-decor-left" aria-hidden="true"><span>♡</span><span>✧</span><span>♥</span><span>୨୧</span><span>❀</span></div>
    <div className="page-side-decor page-side-decor-right" aria-hidden="true"><span>❀</span><span>♡</span><span>✦</span><span>♥</span><span>♡</span></div>
    <button className="back-button" onClick={onBack}><ArrowLeft size={16}/> Назад</button>
    <div className="sub-heading"><div className="sub-icon">{icon}</div><span className="eyebrow">A LITTLE MEMORY · ГЛАВА {step} ИЗ {journeyStepCount}</span><h2>{title}</h2><p>{subtitle}</p></div>
    {children}
    <div className="journey-footer">
      <div className="journey-progress"><div className="journey-progress-track"><i style={{width:`${step/journeyStepCount*100}%`}}/></div><span>{String(step).padStart(2,'0')} / {String(journeyStepCount).padStart(2,'0')}</span></div>
      {nextHint && <p className="journey-hint">{nextHint}</p>}
      <button className="journey-next" onClick={onNext} disabled={nextDisabled}>{nextLabel}{step===4?<Heart size={15}/>:<ChevronRight size={16}/>}</button>
    </div>
  </motion.section>
}
export default App

