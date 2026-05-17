import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ArrivalScreen } from "../migrated/components/ArrivalScreen";
import { CameraTracking } from "../migrated/components/CameraTracking";
import { DestinationPreview } from "../migrated/components/DestinationPreview";
import { JourneyNavigation } from "../migrated/components/JourneyNavigation";
import { getDestinationById } from "../migrated/data/destinations";

type JourneyState = {
  active: boolean;
  destinationId: string | null;
  progress: number;
  remainingDistance: number;
};

const JOURNEY_STATE_KEY = "migratedJourneyStateV1";
const JOURNEY_TICK_MS = 450;
const JOURNEY_PROGRESS_STEP = 6;
const JOURNEY_AUTO_ARRIVAL_DELAY_MS = 250;

const initialJourneyState: JourneyState = {
  active: false,
  destinationId: null,
  progress: 0,
  remainingDistance: 0,
};

function readJourneyState(): JourneyState {
  if (typeof window === "undefined") return initialJourneyState;
  try {
    const raw = window.sessionStorage.getItem(JOURNEY_STATE_KEY);
    if (!raw) return initialJourneyState;
    const parsed = JSON.parse(raw) as JourneyState;
    if (typeof parsed.progress !== "number" || typeof parsed.remainingDistance !== "number") {
      return initialJourneyState;
    }
    return parsed;
  } catch {
    return initialJourneyState;
  }
}

function writeJourneyState(state: JourneyState) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(JOURNEY_STATE_KEY, JSON.stringify(state));
}

function buildJourneyState(destinationId: string, distance: number): JourneyState {
  return {
    active: true,
    destinationId,
    progress: 0,
    remainingDistance: distance,
  };
}

function useDestinationJourney(destinationId?: string) {
  const navigate = useNavigate();
  const destination = useMemo(() => getDestinationById(destinationId), [destinationId]);
  const [state, setState] = useState<JourneyState>(() => {
    const stored = readJourneyState();
    if (!destination) return stored;
    if (stored.active && stored.destinationId === destination.id) return stored;
    return buildJourneyState(destination.id, destination.distance);
  });

  useEffect(() => {
    if (!destination) return;
    setState(prev => {
      if (prev.active && prev.destinationId === destination.id) return prev;
      return buildJourneyState(destination.id, destination.distance);
    });
  }, [destination]);

  useEffect(() => {
    writeJourneyState(state);
  }, [state]);

  useEffect(() => {
    if (!destination || !state.active) return;
    if (state.destinationId !== destination.id || state.progress >= 100) return;

    const timer = window.setInterval(() => {
      setState(prev => {
        if (prev.destinationId !== destination.id || prev.progress >= 100) return prev;
        return {
          ...prev,
          progress: Math.min(100, prev.progress + JOURNEY_PROGRESS_STEP),
          remainingDistance: Math.max(0, prev.remainingDistance - destination.distance * (JOURNEY_PROGRESS_STEP / 100)),
        };
      });
    }, JOURNEY_TICK_MS);

    return () => window.clearInterval(timer);
  }, [destination, state.active, state.destinationId, state.progress]);

  useEffect(() => {
    if (!destination || !state.active || state.destinationId !== destination.id) return;
    if (state.progress < 100) return;
    const timer = window.setTimeout(() => {
      navigate(`/arrival/${destination.id}`);
    }, JOURNEY_AUTO_ARRIVAL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [destination, state.active, state.destinationId, state.progress, navigate]);

  return { destination, state, setState };
}

export function PlaceDestinationScreen() {
  const navigate = useNavigate();
  const { destinationId } = useParams();
  const destination = getDestinationById(destinationId);

  useEffect(() => {
    if (!destination) navigate("/", { replace: true });
  }, [destination, navigate]);

  if (!destination) return null;

  return (
    <DestinationPreview
      destination={destination}
      onBack={() => navigate("/")}
      onStartJourney={() => {
        writeJourneyState(buildJourneyState(destination.id, destination.distance));
        navigate(`/journey/${destination.id}`);
      }}
    />
  );
}

export function JourneyDestinationScreen() {
  const navigate = useNavigate();
  const { destinationId } = useParams();
  const { destination, state } = useDestinationJourney(destinationId);

  useEffect(() => {
    if (!destination) navigate("/", { replace: true });
  }, [destination, navigate]);

  if (!destination) return null;

  return (
    <JourneyNavigation
      destination={destination}
      progress={state.progress}
      remainingDistance={state.remainingDistance}
      onBack={() => navigate("/")}
      onActivateCamera={() => navigate(`/journey/${destination.id}/camera`)}
    />
  );
}

export function JourneyDestinationCameraScreen() {
  const navigate = useNavigate();
  const { destinationId } = useParams();
  const { destination, state } = useDestinationJourney(destinationId);

  useEffect(() => {
    if (!destination) navigate("/", { replace: true });
  }, [destination, navigate]);

  if (!destination) return null;

  return (
    <CameraTracking
      destination={destination}
      progress={state.progress}
      remainingDistance={state.remainingDistance}
      onBack={() => navigate(`/journey/${destination.id}`)}
    />
  );
}

export function JourneyArrivalScreen() {
  const navigate = useNavigate();
  const { destinationId } = useParams();
  const destination = getDestinationById(destinationId);

  useEffect(() => {
    if (!destination) navigate("/", { replace: true });
  }, [destination, navigate]);

  if (!destination) return null;

  return (
    <ArrivalScreen
      destination={destination}
      onExplore={() => navigate("/")}
      onBackToMap={() => navigate("/")}
    />
  );
}
