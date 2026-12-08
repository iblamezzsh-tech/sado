import type {NextConfig} from "next";
const dev=process.env.NODE_ENV!=="production";
const csp=[
 "default-src 'self'",
 "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'"+(dev?" 'unsafe-eval'":""),
 "style-src 'self' 'unsafe-inline'",
 "img-src 'self' data: blob:",
 "font-src 'self' data:",
 "media-src 'self' blob: data:",
 "worker-src 'self' blob:",
 "connect-src 'self'"+(dev?" ws: wss:":""),
 "object-src 'none'","base-uri 'self'","form-action 'self'","frame-ancestors 'none'"
].join("; ");
const config:NextConfig={poweredByHeader:false,async headers(){return [{source:"/:path*",headers:[
 {key:"X-Content-Type-Options",value:"nosniff"},{key:"Referrer-Policy",value:"no-referrer"},{key:"X-Frame-Options",value:"DENY"},
 {key:"Permissions-Policy",value:"camera=(self), microphone=(self), geolocation=()"},
 // Report-only until legacy inline scripts have been migrated and tested.
 {key:"Content-Security-Policy-Report-Only",value:csp}
 ]},{source:"/sw.js",headers:[{key:"Cache-Control",value:"no-cache, no-store, must-revalidate"}]}]}};
export default config;
