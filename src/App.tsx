import { useMemo, useState, useCallback, useEffect } from 'react';
import { FilterBar } from './components/FilterBar';
import { WorldMap } from './components/WorldMap';
import { PlaceList } from './components/PlaceList';
import { MobileTabBar } from './components/MobileTabBar';
import { DetailPanel } from './components/DetailPanel';
import { places, continents } from './data/places';
import type { MobileView, Place } from './types';
import { useIsDesktop, useMediaQuery } from './hooks/useMediaQuery';
import { usePlaceExplorer } from './hooks/usePlaceExplorer';
import { filterPlaces, getCountryOptions } from './lib/filterPlaces';
import { Chatbot } from './components/Chatbot';
import { FloatingCandies } from './components/FloatingCandies';
import { DeveloperCredit } from './components/DeveloperCredit';
import { DeveloperProjects } from './components/DeveloperProjects';
import { SidebarModeToggle, type SidebarMode } from './components/SidebarModeToggle';
import type { MapChatContext } from './lib/chatSystemPrompt';

function App() {
  const isDesktop = useIsDesktop();
  const isTouchDevice = useMediaQuery('(hover: none) and (pointer: coarse)');

  const [activeContinent, setActiveContinent] = useState<string | null>(null);
  const [activeCountryCode, setActiveCountryCode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileView, setMobileView] = useState<MobileView>('map');
  const [sidebarMode, setSidebarMode] = useState<SidebarMode>('places');

  const countryOptions = useMemo(
    () => getCountryOptions(places, activeContinent),
    [activeContinent],
  );

  const filteredPlaces = useMemo(
    () =>
      filterPlaces(places, {
        continent: activeContinent,
        countryCode: activeCountryCode,
        searchQuery,
      }),
    [activeContinent, activeCountryCode, searchQuery],
  );

  const {
    selectedPlace,
    selectedId,
    selectedIndex,
    selectPlace,
    clearSelection,
    selectNext,
    selectPrev,
    totalInView,
  } = usePlaceExplorer(filteredPlaces);

  const resetFilters = useCallback(() => {
    setActiveContinent(null);
    setActiveCountryCode(null);
    setSearchQuery('');
    clearSelection();
  }, [clearSelection]);

  const handleContinentChange = useCallback((continent: string | null) => {
    setActiveContinent(continent);
    setActiveCountryCode(null);
  }, []);

  const handlePlaceSelect = useCallback(
    (place: Place) => {
      selectPlace(place);
    },
    [selectPlace],
  );

  const handlePlaceSelectFromList = useCallback(
    (place: Place) => {
      selectPlace(place);
      if (!isDesktop) {
        setMobileView('map');
      }
    },
    [isDesktop, selectPlace],
  );

  const handleViewDetails = useCallback(
    (place: Place) => {
      selectPlace(place);
    },
    [selectPlace],
  );

  useEffect(() => {
    if (isDesktop) return;
    document.body.style.overflow =
      mobileView === 'map' && !selectedPlace ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDesktop, mobileView, selectedPlace]);

  const stats = { total: places.length, shown: filteredPlaces.length };

  const activeCountryName = useMemo(() => {
    if (!activeCountryCode) return null;
    return countryOptions.find((c) => c.code === activeCountryCode)?.name ?? null;
  }, [activeCountryCode, countryOptions]);

  const chatMapContext: MapChatContext = useMemo(
    () => ({
      activeContinent,
      activeCountryCode,
      activeCountryName,
      searchQuery,
      filteredCount: filteredPlaces.length,
      totalCount: places.length,
      visiblePlaces: filteredPlaces,
    }),
    [
      activeContinent,
      activeCountryCode,
      activeCountryName,
      searchQuery,
      filteredPlaces,
    ],
  );

  const showDetail =
    selectedPlace !== null && filteredPlaces.some((p) => p.id === selectedPlace.id);

  const detailProps = showDetail
    ? {
        place: selectedPlace,
        index: selectedIndex,
        total: totalInView,
        onClose: clearSelection,
        onPrev: selectPrev,
        onNext: selectNext,
      }
    : null;

  const filterBar = (
    <FilterBar
      continents={continents}
      activeContinent={activeContinent}
      onContinentChange={handleContinentChange}
      countries={countryOptions}
      activeCountryCode={activeCountryCode}
      onCountryChange={setActiveCountryCode}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      stats={stats}
      compact={!isDesktop}
      onResetFilters={resetFilters}
    />
  );

  return (
    <>
      <FloatingCandies />
      <div className="relative z-10 grid h-dvh max-h-dvh overflow-hidden bg-transparent lg:grid-cols-[minmax(260px,380px)_1fr] xl:grid-cols-[minmax(300px,420px)_1fr]">
      <aside className="candy-panel hidden min-h-0 flex-col overflow-hidden border-surface-2 lg:flex lg:border-r">
        {filterBar}
        <SidebarModeToggle mode={sidebarMode} onChange={setSidebarMode} />
        {sidebarMode === 'places' ? (
          <>
            {detailProps && <DetailPanel {...detailProps} variant="inline" />}
            <PlaceList
              places={filteredPlaces}
              selectedId={selectedId}
              onSelect={handlePlaceSelect}
              onResetFilters={resetFilters}
            />
          </>
        ) : (
          <DeveloperProjects />
        )}
        <DeveloperCredit onShowProjects={() => setSidebarMode('projects')} />
      </aside>

      <section
        id="panel-projects"
        role="tabpanel"
        aria-label="Developer projects"
        hidden={isDesktop || mobileView !== 'projects'}
        className={`candy-panel flex min-h-0 flex-col overflow-hidden lg:hidden ${
          mobileView === 'projects' ? 'flex' : 'hidden'
        }`}
      >
        <DeveloperProjects />
        <DeveloperCredit />
      </section>

      <section
        id="panel-filters"
        role="tabpanel"
        aria-label="Filters"
        hidden={isDesktop || mobileView !== 'filters'}
        className={`candy-panel flex min-h-0 flex-col overflow-hidden lg:hidden ${
          mobileView === 'filters' ? 'flex' : 'hidden'
        }`}
      >
        <div className="flex-1 overflow-y-auto overscroll-contain pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
          {filterBar}
        </div>
      </section>

      <section
        id="panel-list"
        role="tabpanel"
        aria-label="Places list"
        hidden={isDesktop || mobileView !== 'list'}
        className={`candy-panel flex min-h-0 flex-col overflow-hidden lg:hidden ${
          mobileView === 'list' ? 'flex' : 'hidden'
        }`}
      >
        <div className="shrink-0 border-b border-surface-2 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <h2 className="m-0 text-lg font-bold">🍬 Sweet spots</h2>
          <p className="mt-0.5 text-xs text-muted">
            {stats.shown} results · tap for details
          </p>
        </div>
        {detailProps && mobileView === 'list' && (
          <DetailPanel {...detailProps} variant="inline" />
        )}
        <PlaceList
          places={filteredPlaces}
          selectedId={selectedId}
          onSelect={handlePlaceSelectFromList}
          onResetFilters={resetFilters}
        />
      </section>

      <main
        id="panel-map"
        role="tabpanel"
        aria-label="Map"
        className={`relative min-h-0 min-w-0 ${
          isDesktop || mobileView === 'map' ? 'block' : 'hidden'
        } ${!isDesktop ? 'pb-[calc(3.75rem+env(safe-area-inset-bottom))]' : ''}`}
      >
        <WorldMap
          places={filteredPlaces}
          selectedPlace={showDetail ? selectedPlace : null}
          selectedCountryCode={activeCountryCode}
          onSelectPlace={handlePlaceSelect}
          onViewDetails={handleViewDetails}
          isTouchDevice={isTouchDevice}
          onResetFilters={resetFilters}
        />
        {!isDesktop && detailProps && mobileView === 'map' && (
          <DetailPanel {...detailProps} variant="overlay" />
        )}
      </main>

      {!isDesktop && (
        <MobileTabBar
          active={mobileView}
          onChange={setMobileView}
          placeCount={filteredPlaces.length}
        />
      )}

      <Chatbot mapContext={chatMapContext} />
      </div>
    </>
  );
}

export default App;
