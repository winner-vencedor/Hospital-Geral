import withPWA from "@ducanh2912/next-pwa";

export default withPWA({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  workboxOptions: {
    clientsClaim: true,
    skipWaiting: true,
  },
})({
  reactStrictMode: true,
  turbopack: {}
});