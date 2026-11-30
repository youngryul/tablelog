import { useEffect, useRef, useState } from 'react'
import { loadKakaoMaps } from '../../lib/kakaoMapLoader'
import type { MapBoundsQuery, PlaceSearchResult, PlaceSummary } from '../../types/place'
import { getMarkerVariant } from './PlaceMarker'
import { STAR_PATH } from '../ui/StarrySky'

interface MapViewProps {
  center: { lat: number; lng: number }
  markers: PlaceSummary[]
  onBoundsChange: (bounds: MapBoundsQuery) => void
  onMarkerClick: (placeId: string) => void
  searchResults?: PlaceSearchResult[]
  activeSearchResultId?: string | null
  onSearchResultClick?: (result: PlaceSearchResult) => void
}

// 기록이 쌓일수록 별이 밝아진다: 가고 싶은 곳(빈 별) → 다녀온 곳(하늘색 별) → 최애(빛나는 금빛 별)
const MARKER_COLORS: Record<ReturnType<typeof getMarkerVariant>, string> = {
  saved: '#b9a7e8',
  visited: '#8cc4f0',
  favorite: '#ffd98a',
}

const NIGHT = '#1d2150'
const LANTERN = '#ffd98a'

function toDataUrl(svg: string) {
  // 한글 등 비ASCII가 섞여도 깨지지 않도록 UTF-8로 인코딩한다.
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function createMarkerImage(kakao: any, variant: keyof typeof MARKER_COLORS) {
  const color = MARKER_COLORS[variant]
  const isFilled = variant !== 'saved'
  const glow =
    variant === 'favorite'
      ? `<circle cx="20" cy="18" r="17" fill="${color}" opacity="0.35"/>`
      : ''
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="46" viewBox="0 0 40 46">
    ${glow}
    <path d="M20 44 l-5-8 h10 z" fill="${NIGHT}"/>
    <circle cx="20" cy="18" r="13" fill="${NIGHT}" stroke="${color}" stroke-width="2"/>
    <g transform="translate(10.4 8.6) scale(0.8)">
      <path d="${STAR_PATH}" fill="${isFilled ? color : 'none'}" stroke="${color}" stroke-width="${isFilled ? 0 : 2}" stroke-linejoin="round"/>
    </g>
  </svg>`
  return new kakao.maps.MarkerImage(toDataUrl(svg), new kakao.maps.Size(40, 46), {
    offset: new kakao.maps.Point(20, 44),
  })
}

// 검색 결과 핀: 내 별(원형)과 구분되도록 번호가 적힌 랜턴빛 물방울 핀으로 그린다.
function createSearchMarkerImage(kakao: any, label: number, isActive: boolean) {
  const width = isActive ? 40 : 32
  const height = isActive ? 52 : 42
  const fill = isActive ? LANTERN : NIGHT
  const textColor = isActive ? NIGHT : LANTERN
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 32 42">
    <path d="M16 1.5C8 1.5 1.5 8 1.5 16c0 11.5 14.5 24.5 14.5 24.5S30.5 27.5 30.5 16C30.5 8 24 1.5 16 1.5z" fill="${fill}" stroke="${LANTERN}" stroke-width="2.5"/>
    <text x="16" y="21" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="700" fill="${textColor}">${label}</text>
  </svg>`
  return new kakao.maps.MarkerImage(toDataUrl(svg), new kakao.maps.Size(width, height), {
    offset: new kakao.maps.Point(width / 2, height),
  })
}

function boundsToQuery(bounds: any): MapBoundsQuery {
  const sw = bounds.getSouthWest()
  const ne = bounds.getNorthEast()
  return { minLat: sw.getLat(), maxLat: ne.getLat(), minLng: sw.getLng(), maxLng: ne.getLng() }
}

export function MapView({
  center,
  markers,
  onBoundsChange,
  onMarkerClick,
  searchResults = [],
  activeSearchResultId = null,
  onSearchResultClick,
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<any>(null)
  const clustererRef = useRef<any>(null)
  const kakaoMarkersRef = useRef<any[]>([])
  const searchMarkersRef = useRef<any[]>([])
  const onBoundsChangeRef = useRef(onBoundsChange)
  const onMarkerClickRef = useRef(onMarkerClick)
  const onSearchResultClickRef = useRef(onSearchResultClick)
  // SDK 로딩이 끝나기 전에 들어온 props도 지도 생성 직후 반영되도록 준비 상태를 state로 둔다.
  const [isMapReady, setIsMapReady] = useState(false)

  onBoundsChangeRef.current = onBoundsChange
  onMarkerClickRef.current = onMarkerClick
  onSearchResultClickRef.current = onSearchResultClick

  useEffect(() => {
    let cancelled = false

    loadKakaoMaps().then(() => {
      if (cancelled || !containerRef.current) return
      const kakao = window.kakao

      const map = new kakao.maps.Map(containerRef.current, {
        center: new kakao.maps.LatLng(center.lat, center.lng),
        level: 4,
      })
      mapRef.current = map
      clustererRef.current = new kakao.maps.MarkerClusterer({
        map,
        averageCenter: true,
        minLevel: 7,
        // 클러스터도 "별 무리"처럼: 남색 원 + 랜턴빛 테두리와 숫자
        styles: [
          {
            width: '44px',
            height: '44px',
            background: 'rgba(29, 33, 80, 0.92)',
            border: `2px solid ${LANTERN}`,
            borderRadius: '9999px',
            boxShadow: '0 0 16px rgba(255, 217, 138, 0.55)',
            color: LANTERN,
            textAlign: 'center',
            fontWeight: '700',
            lineHeight: '40px',
          },
        ],
      })

      kakao.maps.event.addListener(map, 'idle', () => {
        onBoundsChangeRef.current(boundsToQuery(map.getBounds()))
      })

      onBoundsChangeRef.current(boundsToQuery(map.getBounds()))
      setIsMapReady(true)
    })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!isMapReady) return
    const kakao = window.kakao
    mapRef.current.panTo(new kakao.maps.LatLng(center.lat, center.lng))
  }, [isMapReady, center.lat, center.lng])

  useEffect(() => {
    if (!isMapReady) return
    const kakao = window.kakao

    clustererRef.current?.clear()
    kakaoMarkersRef.current.forEach((marker) => marker.setMap(null))

    kakaoMarkersRef.current = markers.map((place) => {
      const marker = new kakao.maps.Marker({
        position: new kakao.maps.LatLng(place.latitude, place.longitude),
        image: createMarkerImage(kakao, getMarkerVariant(place)),
        title: place.name,
      })
      kakao.maps.event.addListener(marker, 'click', () => onMarkerClickRef.current(place.id))
      return marker
    })

    clustererRef.current?.addMarkers(kakaoMarkersRef.current)
  }, [isMapReady, markers])

  // 새 검색 결과가 오면 모든 핀이 화면에 들어오도록 지도 범위를 맞춘다.
  useEffect(() => {
    if (!isMapReady || searchResults.length === 0) return
    const kakao = window.kakao
    const bounds = new kakao.maps.LatLngBounds()
    searchResults.forEach((result) => bounds.extend(new kakao.maps.LatLng(result.latitude, result.longitude)))
    mapRef.current.setBounds(bounds)
  }, [isMapReady, searchResults])

  // 검색 결과 핀은 clusterer에 넣지 않고 지도에 직접 올려 항상 개별 핀으로 보이게 한다.
  useEffect(() => {
    if (!isMapReady) return
    const kakao = window.kakao
    const map = mapRef.current

    searchMarkersRef.current = searchResults.map((result, index) => {
      const isActive = result.externalPlaceId === activeSearchResultId
      const marker = new kakao.maps.Marker({
        map,
        position: new kakao.maps.LatLng(result.latitude, result.longitude),
        image: createSearchMarkerImage(kakao, index + 1, isActive),
        title: result.name,
        zIndex: isActive ? 20 : 10,
      })
      kakao.maps.event.addListener(marker, 'click', () => onSearchResultClickRef.current?.(result))
      return marker
    })

    return () => {
      searchMarkersRef.current.forEach((marker) => marker.setMap(null))
      searchMarkersRef.current = []
    }
  }, [isMapReady, searchResults, activeSearchResultId])

  return <div ref={containerRef} className="map-night relative z-0 h-full w-full" />
}
