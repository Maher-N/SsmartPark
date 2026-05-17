import { RouterProvider } from "react-router";
import { router } from "./routes";
import { ChildFoundProvider } from "./context/ChildFoundContext";
import { NotificationsProvider } from "./context/NotificationsContext";
import { FoodCartProvider } from "./context/FoodCartContext";

export default function App() {
  return (
    <ChildFoundProvider>
      <NotificationsProvider>
        <FoodCartProvider>
          <RouterProvider router={router} />
        </FoodCartProvider>
      </NotificationsProvider>
    </ChildFoundProvider>
  );
}
