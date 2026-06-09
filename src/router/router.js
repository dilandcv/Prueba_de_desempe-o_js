import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import reservationFormView from "@/views/reservationFormView";
import { isAuthenticated } from "@/utils";

const routes = {
  "/": loginView,
  "/home": homeView,
  "/create-reservation": reservationFormView,
};

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");

  let path = window.location.pathname;

  if (path === "/home" && !isAuthenticated()) {
    path = "/";
    history.replaceState({}, "", "/");
  }
  if (path === "/" && isAuthenticated()) {
    path = "/home";
  }

  const view = routes[path] || loginView;

  app.innerHTML = view();
};

window.addEventListener("popstate", router);
