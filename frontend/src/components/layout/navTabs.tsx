import { ConstellationIcon, LanternIcon, MoonMapIcon, SleepyFaceIcon } from '../ui/Icons'

export const NAV_TABS = [
  { to: '/', label: '밤하늘 지도', short: '지도', Icon: MoonMapIcon },
  { to: '/timeline', label: '추억 별자리', short: '추억', Icon: ConstellationIcon },
  { to: '/saved', label: '모아둔 별', short: '저장', Icon: LanternIcon },
  { to: '/profile', label: '나의 하늘', short: '나', Icon: SleepyFaceIcon },
]
