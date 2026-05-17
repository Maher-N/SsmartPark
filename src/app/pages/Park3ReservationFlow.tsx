import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router";
import { SelectParkScreen } from "../components/screens/SelectParkScreen";
import { BookingDetailsScreen } from "../components/screens/BookingDetailsScreen";
import { PaymentScreen } from "../components/screens/PaymentScreen";
import { ConfirmedScreen } from "../components/screens/ConfirmedScreen";
import { QRTicketScreen } from "../components/screens/QRTicketScreen";
import { MapDirectionsScreen } from "../components/screens/MapDirectionsScreen";
import { ARLiveScreen } from "../components/screens/ARLiveScreen";

type ParkingScreen =
  | "select-park"
  | "booking-details"
  | "payment"
  | "confirmed"
  | "qr-ticket"
  | "map"
  | "ar-live";

export function Park3ReservationFlow() {
  const navigateToRoute = useNavigate();
  const [screen, setScreen] = useState<ParkingScreen>("select-park");
  const [direction, setDirection] = useState(1);

  const navigate = (to: ParkingScreen, dir = 1) => {
    setDirection(dir);
    setScreen(to);
  };

  const variants = {
    enter: (dir: number) => ({ x: dir * 420, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir * -420, opacity: 0 }),
  };

  return (
    <div className="relative size-full overflow-hidden bg-[#F7F8FC]">
      <AnimatePresence custom={direction} mode="popLayout">
        <motion.div
          key={screen}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: "tween", duration: 0.28, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {screen === "select-park" && (
            <SelectParkScreen
              onBack={() => navigateToRoute("/")}
              onNext={() => navigate("booking-details")}
            />
          )}
          {screen === "booking-details" && (
            <BookingDetailsScreen
              onNext={() => navigate("payment")}
              onBack={() => navigate("select-park", -1)}
            />
          )}
          {screen === "payment" && (
            <PaymentScreen
              onNext={() => navigate("confirmed")}
              onBack={() => navigate("booking-details", -1)}
            />
          )}
          {screen === "confirmed" && (
            <ConfirmedScreen
              onBack={() => navigate("payment", -1)}
              onViewTicket={() => navigate("qr-ticket")}
            />
          )}
          {screen === "qr-ticket" && (
            <QRTicketScreen
              onBack={() => navigate("confirmed", -1)}
              onDirections={() => navigate("map")}
              onLiveView={() => navigate("ar-live")}
            />
          )}
          {screen === "map" && (
            <MapDirectionsScreen onBack={() => navigate("qr-ticket", -1)} />
          )}
          {screen === "ar-live" && (
            <ARLiveScreen onClose={() => navigateToRoute("/")} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
