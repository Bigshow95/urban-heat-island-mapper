import { useMemo, useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  Building2,
  Calculator,
  FlaskConical,
  Gauge,
  Globe2,
  Leaf,
  Sprout,
  SunMedium,
  ThermometerSun,
  Trees,
  Waves
} from 'lucide-react'
import { locations, recommendationPlans, solutions, subjectCards } from './data'
import kazakhstanMap from './assets/kazakhstan-map.svg'

const riskStyles = {
  low: {
    label: 'Low',
    marker: 'bg-cyan-500',
    badge: 'bg-cyan-100 text-cyan-900 ring-cyan-200',
    card: 'border-cyan-200 bg-cyan-50/70',
    text: 'text-cyan-700'
  },
  medium: {
    label: 'Medium',
    marker: 'bg-amber-500',
    badge: 'bg-amber-100 text-amber-950 ring-amber-200',
    card: 'border-amber-200 bg-amber-50/75',
    text: 'text-amber-700'
  },
  high: {
    label: 'High',
    marker: 'bg-rose-500',
    badge: 'bg-rose-100 text-rose-950 ring-rose-200',
    card: 'border-rose-200 bg-rose-50/80',
    text: 'text-rose-700'
  }
}

const subjectIcons = [Calculator, Leaf, SunMedium, FlaskConical, Globe2]
const solutionIcons = [Trees, FlaskConical, SunMedium, Building2, BarChart3]

function getRiskLevel(score) {
  if (score <= 3) return 'low'
  if (score <= 6) return 'medium'
  return 'high'
}

function calculateRisk(vegetationCover, buildingDensity, surfaceTemperature) {
  const risk =
    0.4 * (buildingDensity / 10) +
    0.4 * ((100 - vegetationCover) / 10) +
    0.2 * (surfaceTemperature / 5)

  return Math.round(Math.min(10, Math.max(1, risk)))
}

function SectionHeader({ eyebrow, title, children, inverted = false }) {
  return (
    <div className="mx-auto mb-8 max-w-3xl text-center">
      <p className={`text-sm font-bold uppercase tracking-[0.18em] ${inverted ? 'text-emerald-200' : 'text-emerald-700'}`}>{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-black md:text-4xl ${inverted ? 'text-white' : 'text-slate-950'}`}>{title}</h2>
      {children && <p className={`mt-4 text-base leading-7 ${inverted ? 'text-slate-300' : 'text-slate-600'}`}>{children}</p>}
    </div>
  )
}

function Metric({ icon: Icon, label, value, tone = 'text-emerald-700' }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
        <Icon className={`h-4 w-4 ${tone}`} />
        {label}
      </div>
      <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
    </div>
  )
}

function App() {
  const [selectedLocation, setSelectedLocation] = useState(locations[0])
  const [vegetationCover, setVegetationCover] = useState(30)
  const [buildingDensity, setBuildingDensity] = useState(70)
  const [surfaceTemperature, setSurfaceTemperature] = useState(36)

  const calculatorScore = useMemo(
    () => calculateRisk(vegetationCover, buildingDensity, surfaceTemperature),
    [vegetationCover, buildingDensity, surfaceTemperature]
  )

  const activeRisk = riskStyles[getRiskLevel(selectedLocation.heatRiskScore)]
  const calculatorRisk = riskStyles[getRiskLevel(calculatorScore)]
  const recommendationPlan = recommendationPlans.find((plan) => plan.score === calculatorScore)

  return (
    <main className="min-h-screen bg-[#f4fbf7] text-slate-900">
      <Hero />
      <AboutWebsite />

      <section id="map" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Interactive Dashboard" title="Kazakhstan Heat Risk Map">
            Click a city or natural zone to compare urban heat hotspots with cooler reference areas.
          </SectionHeader>

          <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
            <div className="overflow-hidden rounded-[2rem] border border-emerald-100 bg-white p-5 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-emerald-700">Surface heat intensity</p>
                  <h3 className="text-2xl font-black text-slate-950">Stylized Kazakhstan Map</h3>
                </div>
                <div className="flex gap-2 text-xs font-bold">
                  <LegendItem color="bg-cyan-500" label="Low" />
                  <LegendItem color="bg-amber-500" label="Medium" />
                  <LegendItem color="bg-rose-500" label="High" />
                </div>
              </div>

              <div className="relative mt-5 min-h-[380px] overflow-hidden rounded-[1.5rem] border border-emerald-100 bg-[linear-gradient(135deg,#d8f5ee_0%,#ecfdf5_46%,#fff7ed_100%)] p-4">
                <img
                  className="absolute left-1/2 top-1/2 z-0 h-auto w-[96%] -translate-x-1/2 -translate-y-1/2 select-none object-contain drop-shadow-sm"
                  src={kazakhstanMap}
                  alt="Regional map of Kazakhstan"
                  draggable="false"
                />
                {locations.map((item) => {
                  const level = getRiskLevel(item.heatRiskScore)
                  const style = riskStyles[level]
                  const isActive = item.location === selectedLocation.location

                  return (
                    <button
                      key={item.location}
                      className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 text-left focus:outline-none ${isActive ? 'scale-105' : ''}`}
                      style={item.mapPosition}
                      onClick={() => setSelectedLocation(item)}
                      aria-label={`Show ${item.location}`}
                    >
                      <span
                        className={`block h-5 w-5 rounded-full ${style.marker} ring-4 ring-white shadow-lg transition group-hover:scale-125 ${isActive ? 'animate-pulseSoft' : ''}`}
                      />
                      <span className="pointer-events-none absolute left-1/2 top-7 hidden w-max -translate-x-1/2 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-800 shadow-md md:block">
                        {item.location}
                      </span>
                    </button>
                  )
                })}

                <div className="absolute bottom-4 left-4 right-4 z-10 grid gap-2 rounded-2xl bg-white/82 p-3 shadow-sm backdrop-blur md:grid-cols-3">
                  <MiniStat label="Highest risk" value="Shymkent" tone="text-rose-600" />
                  <MiniStat label="Coolest model" value="Katon-Karagay" tone="text-cyan-700" />
                  <MiniStat label="Core variable" value="Vegetation cover" tone="text-emerald-700" />
                </div>
              </div>
            </div>

            <div className={`rounded-[2rem] border p-6 shadow-soft ${activeRisk.card}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.15em] text-slate-500">Selected location</p>
                  <h3 className="mt-2 text-3xl font-black text-slate-950">{selectedLocation.location}</h3>
                  <p className="mt-1 text-sm font-bold text-slate-500">{selectedLocation.type}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-sm font-black ring-1 ${activeRisk.badge}`}>
                  {activeRisk.label} risk
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Metric icon={Sprout} label="Vegetation" value={`${selectedLocation.vegetationCover}%`} />
                <Metric icon={ThermometerSun} label="Avg annual" value={`${selectedLocation.avgAnnualTemperature}°C`} tone="text-orange-600" />
                <Metric icon={SunMedium} label="Surface temp" value={`${selectedLocation.surfaceTemperature}°C`} tone="text-rose-600" />
                <Metric icon={Building2} label="Building density" value={`${selectedLocation.buildingDensity}%`} tone="text-slate-700" />
              </div>

              <div className="mt-5 rounded-2xl bg-white/75 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-slate-500">Heat Risk Score</p>
                    <p className={`text-5xl font-black ${activeRisk.text}`}>{selectedLocation.heatRiskScore}/10</p>
                  </div>
                  <Gauge className={`h-12 w-12 ${activeRisk.text}`} />
                </div>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${activeRisk.marker}`}
                    style={{ width: `${selectedLocation.heatRiskScore * 10}%` }}
                  />
                </div>
              </div>

              <InfoList title="Main causes" items={selectedLocation.causes} />
              <InfoList title="Recommended mitigation" items={selectedLocation.recommendations} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">What-if Simulator</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-4xl">Heat Risk Score Calculator</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Adjust land cover and temperature values to estimate heat risk. The score weighs building density and
              missing vegetation most heavily, then adds surface temperature.
            </p>
            <div className={`mt-6 rounded-[2rem] border p-6 ${calculatorRisk.card}`}>
              <p className="text-sm font-bold text-slate-500">Predicted score</p>
              <div className="mt-2 flex items-end gap-3">
                <span className={`text-7xl font-black ${calculatorRisk.text}`}>{calculatorScore}</span>
                <span className="pb-3 text-xl font-bold text-slate-500">/ 10</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-600">
                Formula: 0.4 x building density + 0.4 x missing vegetation + 0.2 x surface temperature factor.
              </p>
            </div>
            <RecommendationCard plan={recommendationPlan} score={calculatorScore} compact />
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-soft">
            <SliderControl label="Vegetation cover" value={vegetationCover} min={0} max={100} unit="%" onChange={setVegetationCover} />
            <SliderControl label="Building density" value={buildingDensity} min={0} max={100} unit="%" onChange={setBuildingDensity} />
            <SliderControl label="Surface temperature" value={surfaceTemperature} min={10} max={50} unit="°C" onChange={setSurfaceTemperature} />
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <PresetButton label="Dense city" onClick={() => setInputs(18, 78, 39, setVegetationCover, setBuildingDensity, setSurfaceTemperature)} />
              <PresetButton label="Green district" onClick={() => setInputs(55, 35, 29, setVegetationCover, setBuildingDensity, setSurfaceTemperature)} />
              <PresetButton label="Natural park" onClick={() => setInputs(72, 4, 20, setVegetationCover, setBuildingDensity, setSurfaceTemperature)} />
            </div>
          </div>
        </div>
      </section>

      <section id="science" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Science Integration" title="Five Subjects, One Environmental Problem">
            The project connects heat risk to living systems, chemical air quality, physical energy transfer,
            environmental planning, and computational modeling.
          </SectionHeader>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {subjectCards.map((card, index) => {
              const Icon = subjectIcons[index]
              return (
                <article key={card.title} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                  <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${card.accent} text-white`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">
                    {card.range}
                  </span>
                  <h3 className="mt-3 text-xl font-black text-slate-950">{card.title}</h3>
                  <p className="mt-2 text-sm font-black text-emerald-700">{card.strategy}</p>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                    {card.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section id="solutions" className="bg-slate-950 px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Mitigation Toolkit" title="Sustainable Cooling Solutions" inverted>
            Each solution is practical, science-based, and connected to one subject area.
          </SectionHeader>
          <div className="mb-6 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
            <RecommendationCard plan={recommendationPlan} score={calculatorScore} inverted />
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.15em] text-emerald-200">Increasing complexity</p>
              <h3 className="mt-2 text-xl font-black text-white">Score-based mitigation ladder</h3>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {recommendationPlans.map((plan) => {
                  const level = riskStyles[getRiskLevel(plan.score)]
                  const active = plan.score === calculatorScore

                  return (
                    <div
                      key={plan.score}
                      className={`rounded-2xl border p-3 transition ${
                        active
                          ? 'border-white bg-white text-slate-950 shadow-glow'
                          : 'border-white/10 bg-slate-900/70 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${level.marker}`} />
                        <span className="text-sm font-black">{plan.score}/10</span>
                      </div>
                      <p className={`mt-2 text-xs font-bold ${active ? 'text-slate-700' : 'text-slate-400'}`}>{plan.focus}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {solutions.map((solution, index) => {
              const Icon = solutionIcons[index]
              return (
                <article key={solution.name} className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.09]">
                  <Icon className="h-8 w-8 text-emerald-300" />
                  <p className="mt-4 text-sm font-bold text-emerald-200">{solution.title}</p>
                  <h3 className="mt-1 text-xl font-black">{solution.name}</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                    {solution.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <ComparisonTable />
    </main>
  )
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-14 pt-8 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(16,185,129,0.18),transparent_34%),radial-gradient(circle_at_84%_15%,rgba(14,165,233,0.18),transparent_30%),linear-gradient(180deg,#ecfdf5_0%,#f8fafc_100%)]" />
      <nav className="mx-auto flex max-w-7xl items-center justify-between py-4">
        <div className="flex items-center gap-3 font-black text-slate-950">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-glow">
            <ThermometerSun className="h-5 w-5" />
          </span>
          UHI Mapper
        </div>
        <div className="hidden items-center gap-2 rounded-full bg-white/80 p-1 text-sm font-bold text-slate-700 shadow-sm ring-1 ring-emerald-100 backdrop-blur md:flex">
          <a className="rounded-full px-4 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" href="#about">About</a>
          <a className="rounded-full px-4 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" href="#map">Map</a>
          <a className="rounded-full px-4 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" href="#science">Science</a>
          <a className="rounded-full px-4 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" href="#solutions">Toolkit</a>
          <a className="rounded-full px-4 py-2 transition hover:bg-emerald-50 hover:text-emerald-700" href="#data">Data</a>
        </div>
        <a href="#map" className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-emerald-700 sm:inline-flex">
          Explore
        </a>
      </nav>

      <div className="mx-auto grid max-w-7xl items-center gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-18">
        <div>
          <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-emerald-800 shadow-sm ring-1 ring-emerald-100">
            School science integration project
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[1.02] text-slate-950 md:text-7xl">
            Urban Heat Island Mapper
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-700">
            An interactive tool for identifying urban heat hotspots and suggesting sustainable cooling solutions.
          </p>
          <p className="mt-4 max-w-2xl leading-7 text-slate-600">
            Cities can become several degrees hotter than surrounding rural areas because concrete, asphalt, and
            buildings absorb sunlight, store energy, and release heat back into the air.
          </p>
          <a
            href="#map"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-base font-black text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-emerald-700"
          >
            Explore Heat Map
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
        <div className="relative">
          <div className="rounded-[2rem] border border-white/80 bg-white/70 p-4 shadow-soft backdrop-blur">
            <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-emerald-200">Live dashboard preview</p>
                  <h2 className="mt-1 text-2xl font-black">Kazakhstan heat risk</h2>
                </div>
                <Waves className="h-8 w-8 text-cyan-300" />
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3">
                <HeroKpi label="Cities" value="3" />
                <HeroKpi label="Parks" value="3" />
                <HeroKpi label="Max risk" value="9/10" />
              </div>
              <div className="mt-6 space-y-3">
                {locations.slice(0, 3).map((item) => (
                  <div key={item.location} className="flex items-center gap-3 rounded-2xl bg-white/8 p-3">
                    <span className={`h-3 w-3 rounded-full ${riskStyles[getRiskLevel(item.heatRiskScore)].marker}`} />
                    <span className="flex-1 font-bold">{item.location}</span>
                    <span className="font-black">{item.heatRiskScore}/10</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-3xl bg-white p-4 shadow-soft md:block">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">Cooling lever</p>
            <p className="mt-1 text-2xl font-black text-emerald-700">+ green cover</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutWebsite() {
  const details = [
    {
      title: 'Purpose',
      text: 'The website helps identify where urban heat risk is strongest in Kazakhstan and compares cities with natural zones that stay cooler because of vegetation, water, and low construction density.'
    },
    {
      title: 'How It Works',
      text: 'Each map marker opens a local data profile with vegetation cover, average annual temperature, estimated surface temperature, building density, causes, and recommended mitigation measures.'
    },
    {
      title: 'Scientific Idea',
      text: 'Urban heat islands form when dark surfaces absorb solar radiation, buildings trap heat, and reduced vegetation lowers natural cooling from shade and transpiration.'
    },
    {
      title: 'Practical Use',
      text: 'Students and planners can test what-if scenarios with the calculator, then choose cooling strategies such as green corridors, cool roofs, reflective pavement, zoning rules, and simulation dashboards.'
    }
  ]

  return (
    <section id="about" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="About The Website" title="What This Mapper Demonstrates">
          Urban Heat Island Mapper is a school science integration dashboard that turns environmental data into a
          clear visual story about city heat, land cover, and sustainable cooling.
        </SectionHeader>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {details.map((item) => (
            <article key={item.title} className="rounded-[1.5rem] border border-emerald-100 bg-emerald-50/50 p-5 shadow-sm">
              <h3 className="text-lg font-black text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-5 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 md:grid-cols-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-emerald-700">Inputs</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Vegetation cover, building density, surface temperature, and climate context.</p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-emerald-700">Output</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">A Heat Risk Score from 1 to 10 that makes different locations easy to compare.</p>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-emerald-700">Decision Support</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Recommended solutions connect Biology, Chemistry, Physics, ESS, and Computer Science.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function RecommendationCard({ plan, score, compact = false, inverted = false }) {
  const level = riskStyles[getRiskLevel(score)]

  return (
    <div
      className={`mt-6 rounded-[1.5rem] border p-5 ${
        inverted
          ? 'border-white/10 bg-white/[0.06] text-white'
          : `${level.card} text-slate-950`
      } ${compact ? '' : 'lg:mt-0'}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className={`text-sm font-bold uppercase tracking-[0.15em] ${inverted ? 'text-emerald-200' : 'text-slate-500'}`}>
            Calculator recommendation
          </p>
          <h3 className={`mt-2 text-2xl font-black ${inverted ? 'text-white' : 'text-slate-950'}`}>
            {plan.focus}
          </h3>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-black ring-1 ${level.badge}`}>
          {score}/10 · {plan.level}
        </span>
      </div>

      <p className={`mt-3 text-sm leading-6 ${inverted ? 'text-slate-300' : 'text-slate-600'}`}>
        These actions are selected from the mitigation toolkit according to the calculated heat risk score.
        Higher scores receive more complex, system-level interventions.
      </p>

      <ul className={`mt-4 space-y-2 text-sm leading-6 ${inverted ? 'text-slate-300' : 'text-slate-700'}`}>
        {plan.actions.map((action) => (
          <li key={action} className="flex gap-2">
            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${level.marker}`} />
            {action}
          </li>
        ))}
      </ul>
    </div>
  )
}

function LegendItem({ color, label }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 shadow-sm">
      <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
      {label}
    </span>
  )
}

function MiniStat({ label, value, tone }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className={`text-sm font-black ${tone}`}>{value}</p>
    </div>
  )
}

function InfoList({ title, items }) {
  return (
    <div className="mt-5">
      <h4 className="font-black text-slate-950">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SliderControl({ label, value, min, max, unit, onChange }) {
  return (
    <label className="block rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <span className="font-black text-slate-950">{label}</span>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-black text-emerald-800">
          {value}{unit}
        </span>
      </div>
      <input
        className="mt-4 w-full accent-emerald-600"
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  )
}

function PresetButton({ label, onClick }) {
  return (
    <button
      className="rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm font-black text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-700"
      onClick={onClick}
    >
      {label}
    </button>
  )
}

function setInputs(vegetation, density, temperature, setVegetation, setDensity, setTemperature) {
  setVegetation(vegetation)
  setDensity(density)
  setTemperature(temperature)
}

function ComparisonTable() {
  return (
    <section id="data" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Data Comparison" title="Cities vs Natural Parks">
          High-risk urban sites are highlighted in warmer colors, while natural zones appear as cooler reference systems.
        </SectionHeader>
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-soft">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[880px] border-collapse bg-white text-left">
              <thead className="bg-slate-950 text-white">
                <tr>
                  {['Location', 'Type', 'Vegetation Cover (%)', 'Avg Annual Temp (°C)', 'Building Density (%)', 'Heat Risk Score'].map((heading) => (
                    <th key={heading} className="px-5 py-4 text-sm font-black">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {locations.map((item) => {
                  const level = getRiskLevel(item.heatRiskScore)
                  const style = riskStyles[level]
                  return (
                    <tr key={item.location} className="border-t border-slate-100">
                      <td className="px-5 py-4 font-black text-slate-950">{item.location}</td>
                      <td className="px-5 py-4 text-slate-700">{item.type}</td>
                      <td className="px-5 py-4 text-slate-700">{item.vegetationCover}</td>
                      <td className="px-5 py-4 text-slate-700">{item.avgAnnualTemperature}</td>
                      <td className="px-5 py-4 text-slate-700">{item.buildingDensity}</td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-3 py-1 text-sm font-black ring-1 ${style.badge}`}>
                          {item.heatRiskScore}/10
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroKpi({ label, value }) {
  return (
    <div className="rounded-2xl bg-white/10 p-3">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-300">{label}</p>
      <p className="mt-1 text-2xl font-black">{value}</p>
    </div>
  )
}

export default App
