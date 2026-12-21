import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("routes/_layout.tsx", [
    index("routes/home.tsx"),
    route("usluge", "routes/services.tsx"),
    route("reference", "routes/reference.tsx"),
    route("o-nama", "routes/about.tsx"),
    route("kontakt", "routes/contact.tsx"),

    route("*", "routes/redirect.ts"),
  ]),
] satisfies RouteConfig;
