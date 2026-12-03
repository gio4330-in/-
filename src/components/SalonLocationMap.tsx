import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SALON_INFO } from '../data/salonData';

// Fallback viewport near Nakseongdae Station before live Places API lookup centers on the exact store
const NAKSEONGDAE_VIEWPORT_CENTER = { lat: 37.4765, lng: 126.9635 };

interface ResolvedSalonPlace {
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsUri: string;
}

interface SalonLocationMapProps {
  onPlaceUriChange?: (uri: string) => void;
}

function SalonMapInner({ onPlaceUriChange }: SalonLocationMapProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedSalonPlace | null>(null);
  const [infoWindowOpen, setInfoWindowOpen] = useState(true);
  const [lookupError, setLookupError] = useState(false);

  // Trigger Tier 2 quota notification if JS API loading hits AUTH_FAILURE
  useEffect(() => {
    if (loadingStatus === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      setLookupError(true);
    } else if (loadingStatus === APILoadingStatus.FAILED) {
      setLookupError(true);
    }
  }, [loadingStatus]);

  // Resolve exact store coordinates and verified metadata via Places API (New) Place.searchByText
  useEffect(() => {
    if (!placesLib || !map) return;
    let cancelled = false;

    const locateSalon = async () => {
      try {
        const queries = [
          '앤비스토리헤어 서울 관악구 남부순환로 1949',
          '서울특별시 관악구 남부순환로 1949',
        ];

        let matchedPlace: google.maps.places.Place | undefined;

        for (const textQuery of queries) {
          const response = await placesLib.Place.searchByText({
            textQuery,
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            language: 'ko',
            region: 'kr',
            maxResultCount: 1,
          });

          const candidate = response.places?.[0];
          if (candidate?.location) {
            matchedPlace = candidate;
            break;
          }
        }

        if (cancelled || !matchedPlace?.location) return;

        const latLng: google.maps.LatLngLiteral = {
          lat: matchedPlace.location.lat(),
          lng: matchedPlace.location.lng(),
        };

        const uri = matchedPlace.googleMapsURI || SALON_INFO.googleMapsFallbackUrl;
        setResolvedPlace({
          displayName:
            matchedPlace.displayName || `${SALON_INFO.brandName} ${SALON_INFO.branchName}`,
          formattedAddress: matchedPlace.formattedAddress || SALON_INFO.address,
          location: latLng,
          googleMapsUri: uri,
        });

        onPlaceUriChange?.(uri);
        map.panTo(latLng);
        map.setZoom(17);
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.toLowerCase().includes('quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError(true);
      }
    };

    void locateSalon();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, onPlaceUriChange]);

  if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-[290px] sm:h-[310px] bg-[#FAF8F5] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <MapPin className="w-6 h-6 text-[#8B5E3C]" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#1C1917]">
            {SALON_INFO.brandName} {SALON_INFO.branchName}
          </p>
          <p className="text-xs text-[#57534E]">{SALON_INFO.address}</p>
          <p className="text-xs text-[#8B5E3C]">{SALON_INFO.subwayGuide}</p>
        </div>
        <a
          href={SALON_INFO.googleMapsFallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-white bg-[#292524] hover:bg-[#8B5E3C] rounded-lg transition-colors"
        >
          <span>Google 지도에서 위치 보기</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[290px] sm:h-[310px] bg-[#F2EFEA]">
      <GoogleMap
        defaultCenter={NAKSEONGDAE_VIEWPORT_CENTER}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
      >
        {resolvedPlace?.location && (
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            title={resolvedPlace.displayName}
            onClick={() => setInfoWindowOpen((prev) => !prev)}
          >
            <Pin
              background="#8B5E3C"
              borderColor="#292524"
              glyphColor="#FAF8F5"
              scale={1.15}
            />
          </AdvancedMarker>
        )}

        {resolvedPlace?.location && infoWindowOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={250}
            onCloseClick={() => setInfoWindowOpen(false)}
          >
            <div className="p-0.5 space-y-1 text-[#1C1917]">
              <p className="text-xs font-bold leading-snug">
                {resolvedPlace.displayName}
              </p>
              <p className="text-[11px] text-[#57534E] leading-snug">
                {resolvedPlace.formattedAddress}
              </p>
              <p className="text-[11px] font-medium text-[#8B5E3C]">
                {SALON_INFO.subwayGuide}
              </p>
              <a
                href={resolvedPlace.googleMapsUri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 pt-0.5 text-[11px] font-semibold text-[#292524] underline underline-offset-2"
              >
                <span>Google 지도에서 길찾기</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {lookupError && !resolvedPlace && (
        <div className="absolute bottom-2.5 left-2.5 right-2.5 px-3 py-2 bg-white/95 border border-[#E5DFD6] rounded-lg text-[11px] text-[#57534E] flex items-center justify-between gap-2">
          <span>{SALON_INFO.address}</span>
          <a
            href={SALON_INFO.googleMapsFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#8B5E3C] underline whitespace-nowrap"
          >
            지도 열기
          </a>
        </div>
      )}
    </div>
  );
}

export default function SalonLocationMap({ onPlaceUriChange }: SalonLocationMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="w-full h-[290px] sm:h-[310px] bg-[#FAF8F5] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <MapPin className="w-6 h-6 text-[#8B5E3C]" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#1C1917]">
            {SALON_INFO.brandName} {SALON_INFO.branchName}
          </p>
          <p className="text-xs text-[#57534E]">{SALON_INFO.address}</p>
          <p className="text-xs text-[#8B5E3C]">{SALON_INFO.subwayGuide}</p>
        </div>
        <a
          href={SALON_INFO.googleMapsFallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold text-white bg-[#292524] hover:bg-[#8B5E3C] rounded-lg transition-colors"
        >
          <span>Google 지도에서 위치 보기</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="ko"
      region="KR"
      libraries={['places', 'marker']}
    >
      <SalonMapInner onPlaceUriChange={onPlaceUriChange} />
    </APIProvider>
  );
}
